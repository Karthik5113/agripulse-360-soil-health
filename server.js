const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configure Multer for Soil Health Card uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `card_${Date.now()}${ext}`);
  }
});
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.jpg', '.jpeg', '.png', '.pdf'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPG, JPEG, PNG, and PDF are accepted.'));
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Load rule databases
const loadJSON = (filePath) => {
  try {
    const absolutePath = path.join(__dirname, filePath);
    if (fs.existsSync(absolutePath)) {
      return JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
    }
  } catch (error) {
    console.error(`[DATABASE ERROR] Error loading file ${filePath}:`, error);
  }
  return null;
};

// Cached databases
const districtSoilMapping = loadJSON('database/location/district_mapping.json') || {};
const soilCharacteristics = loadJSON('database/soil_health/soil_characteristics.json') || {};
const cropNutrientExtraction = loadJSON('database/soil_health/crop_nutrient_extraction.json') || {};
const fertilizerRecoveryRules = loadJSON('database/soil_health/fertilizer_recovery_rules.json') || {};
const harvestPerformanceRules = loadJSON('database/soil_health/harvest_performance_rules.json') || {};
const cultivationDurationRules = loadJSON('database/soil_health/cultivation_duration_rules.json') || {};
const waterAvailabilityRules = loadJSON('database/soil_health/water_availability_rules.json') || {};
const cropSuitabilityRules = loadJSON('database/soil_health/crop_suitability_rules.json') || {};
const recommendationRules = loadJSON('database/soil_health/recommendation_rules.json') || {};

// Ensure history database directory exists
const historyDir = path.join(__dirname, 'database', 'soil_health');
if (!fs.existsSync(historyDir)) {
  fs.mkdirSync(historyDir, { recursive: true });
}

// User-scoped history helper
const getUserHistoryFilePath = (userId) => {
  const sanitized = userId.replace(/[^a-zA-Z0-9_]/g, '');
  return path.join(historyDir, `history_${sanitized || 'default_sandbox'}.json`);
};

// ==========================================================================
// WEATHER SERVICE (OPEN-METEO / CLIMATOLOGY FALLBACK)
// ==========================================================================
function fetchWeatherData(lat, lon) {
  return new Promise((resolve) => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,rain&timezone=auto`;
    const options = {
      headers: { 'User-Agent': 'AgriPulse-360-Soil-Health-Module' },
      timeout: 2500 // 2.5 seconds timeout limit
    };

    const req = https.get(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          if (res.statusCode === 200) {
            const parsed = JSON.parse(data);
            const current = parsed.current || {};
            resolve({
              temperature: current.temperature_2m ?? null,
              humidity: current.relative_humidity_2m ?? null,
              rain: current.rain ?? null,
              source: "Live Open-Meteo API"
            });
          } else {
            resolve(null);
          }
        } catch (e) {
          resolve(null);
        }
      });
    });

    req.on('error', () => {
      resolve(null); // Resolve with null on error to fallback gracefully
    });

    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
  });
}

function getClimatologyWeatherFallback(districtName) {
  const month = new Date().getMonth(); // 0 = Jan, 5 = Jun, 11 = Dec
  
  // Monsoon Season (June - Sept)
  if (month >= 5 && month <= 8) {
    return {
      temperature: 26.5,
      humidity: 82,
      rain: 3.5, // mm/hour average forecast
      source: `Historical Monsoon Climatology Lookup (${districtName})`
    };
  }
  // Post-Monsoon & Winter (Oct - Jan)
  if (month >= 9 || month <= 0) {
    return {
      temperature: 21.0,
      humidity: 58,
      rain: 0.0,
      source: `Historical Winter Climatology Lookup (${districtName})`
    };
  }
  // Summer dry season (Feb - May)
  return {
    temperature: 33.5,
    humidity: 42,
    rain: 0.0,
    source: `Historical Dry-Season Climatology Lookup (${districtName})`
  };
}

// ==========================================================================
// ANALYSIS ENGINE
// ==========================================================================
function resolveAgroZoneAndStrengths(stateName, districtName, locationText) {
  const state = (stateName || "").toLowerCase();
  const district = (districtName || "").toLowerCase();
  const loc = (locationText || "").toLowerCase();

  // Check if it matches any hardcoded district mapping first (case-insensitive)
  const matchedKey = Object.keys(districtSoilMapping).find(
    d => d.toLowerCase() === district || d.toLowerCase() === loc || loc.includes(d.toLowerCase())
  );
  if (matchedKey) {
    return {
      district: districtSoilMapping[matchedKey].district,
      zone: districtSoilMapping[matchedKey].zone,
      defaultSoil: districtSoilMapping[matchedKey].defaultSoil,
      strengths: districtSoilMapping[matchedKey].strengths,
      latitude: districtSoilMapping[matchedKey].latitude,
      longitude: districtSoilMapping[matchedKey].longitude
    };
  }

  // Otherwise, dynamic pan-India mapping based on state
  let zone = "General Agro-Climatic Zone";
  let defaultSoil = "Loamy Soil";
  let strengths = [
    "Stable atmospheric humidity profile for crop growth",
    "Responsive soil structure for balanced fertilization"
  ];

  if (state.includes("punjab") || state.includes("haryana") || state.includes("uttar pradesh") || state.includes("bihar") || state.includes("delhi")) {
    zone = "Northern Plains (Alluvial) Zone";
    defaultSoil = "Alluvial Soil";
    strengths = [
      "Rich alluvial soil deposits from river basins",
      "Highly favorable temperature profiles for wheat, mustard, and barley cycles"
    ];
  } else if (state.includes("rajasthan")) {
    zone = "Western Dry (Arid) Zone";
    defaultSoil = "Sandy Soil";
    strengths = [
      "High thermal energy accumulation suitable for drought-resistant millets and sesame",
      "Very low waterlogging risk in light-textured soils"
    ];
  } else if (state.includes("gujarat")) {
    zone = "Western Hilly & Plains Zone";
    defaultSoil = "Sandy Loam";
    strengths = [
      "Good light-tillage texture for groundnut and castor root pegging",
      "Balanced warmth and moisture profile for cash crops"
    ];
  } else if (state.includes("maharashtra") || state.includes("madhya pradesh") || state.includes("chhattisgarh")) {
    zone = "Central Plateau & Hills Zone";
    defaultSoil = "Black Cotton Soil";
    strengths = [
      "Deep moisture-retentive black soils highly favorable for cotton and soybean lint",
      "Rich calcium and magnesium mineral exchange potential"
    ];
  } else if (state.includes("andhra pradesh") || state.includes("telangana") || state.includes("tamil nadu") || state.includes("ap")) {
    zone = "Southern Plateau & Hills Zone";
    defaultSoil = "Red Loam";
    strengths = [
      "Good soil mineral diversity and excellent root aeration",
      "Highly adaptable to tropical and sub-tropical pulse and ragi crop rotations"
    ];
  } else if (state.includes("kerala")) {
    zone = "West Coast Plains & Ghats Zone";
    defaultSoil = "Lateritic Soil";
    strengths = [
      "High organic deposition layers with excellent natural drainage",
      "Perfect acidic-neutral soil balance for cash plantation crops like coconut and coffee"
    ];
  } else if (state.includes("west bengal") || state.includes("odisha") || state.includes("jharkhand") || state.includes("orissa")) {
    zone = "Eastern Plains & Coastal Zone";
    defaultSoil = "Clay Loam";
    strengths = [
      "Sustained clay-moisture release during reproductive plant stages",
      "Strong nutrient retention capacity keeping fertilizers in place"
    ];
  } else if (state.includes("assam") || state.includes("meghalaya") || state.includes("tripura") || state.includes("mizoram") || state.includes("manipur") || state.includes("nagaland") || state.includes("arunachal") || state.includes("sikkim")) {
    zone = "North-Eastern Hilly Zone";
    defaultSoil = "Red Loam";
    strengths = [
      "Rich forest-fringe soil organic matter layer",
      "Cooler temperatures and high moisture suitable for tea and ginger cultivation"
    ];
  } else if (state.includes("jammu") || state.includes("kashmir") || state.includes("himachal") || state.includes("ladakh")) {
    zone = "Western Himalayan Zone";
    defaultSoil = "Loamy Soil";
    strengths = [
      "High organic carbon levels and loose friable loam structure",
      "Cool temperate climates ideal for high-value horticulture and barley"
    ];
  } else if (state.includes("karnataka")) {
    zone = "Karnataka Agro-Climatic Zone";
    defaultSoil = "Red Loam";
    strengths = [
      "Balanced sand-clay composition offering good tillage structure",
      "Optimal temperature transition for Kharif & Rabi cycles"
    ];
  }

  return {
    district: districtName || "General",
    zone,
    defaultSoil,
    strengths,
    latitude: 15.8497,
    longitude: 74.4977
  };
}

async function performAnalysis(input) {
  const {
    location = "Belagavi",
    soilType = "Black Cotton Soil",
    drainage = "Some puddles remain",
    previousCrop = "Rice",
    harvestPerformance = "Average",
    nutrientReplenishment = "Both",
    waterAvailability = "Limited Water",
    cultivationDuration = "2 Seasons",
    labValues = null, // { pH: X, OC: X, N: X, P: X, K: X }
    latitude = null,
    longitude = null,
    district = null,
    state = null
  } = input;

  // 1. Resolve Dynamic Location & Agro-Climatic Zone
  const locationResolution = resolveAgroZoneAndStrengths(state, district || location, location);
  const detectedDistrict = locationResolution.district;
  const detectedSoilZone = locationResolution.zone;
  const resolvedLat = latitude || locationResolution.latitude;
  const resolvedLon = longitude || locationResolution.longitude;

  // 2. Fetch Live/Fallback Weather
  let weather = null;
  if (resolvedLat && resolvedLon) {
    weather = await fetchWeatherData(resolvedLat, resolvedLon);
  }
  let isWeatherFallback = false;
  if (!weather) {
    weather = getClimatologyWeatherFallback(detectedDistrict);
    isWeatherFallback = true;
  }

  // 3. Structured Explainability Matrix
  const structuredReasoning = [
    { finding: "Estimated Nutrient Depletion Risk", level: "Medium", factors: [] },
    { finding: "Moisture Stress Risk", level: "Medium", factors: [] },
    { finding: "Waterlogging Risk", level: "Medium", factors: [] }
  ];

  // 4. Calculate Nutrient Depletion Risk Points (Max: 14)
  let depletionPoints = 0;
  const depletionReasons = structuredReasoning[0].factors;

  // Previous Crop Impact
  const cropImpact = cropNutrientExtraction[previousCrop];
  if (cropImpact) {
    depletionPoints += cropImpact.score_impact;
    if (cropImpact.score_impact > 0) {
      depletionReasons.push(`Previous crop ${previousCrop} has a ${cropImpact.extraction_level.toLowerCase()} nutrient extraction profile (+${cropImpact.score_impact} points).`);
    } else {
      depletionReasons.push(`Previous crop ${previousCrop} is nitrogen-fixing leguminous pulses, replenishing soil nitrogen (-1 point).`);
    }
  }

  // Harvest Performance Impact
  const harvestImpact = harvestPerformanceRules[harvestPerformance];
  if (harvestImpact) {
    depletionPoints += harvestImpact.depletion_impact;
    depletionReasons.push(`Last harvest was ${harvestPerformance} (+${harvestImpact.depletion_impact} points). ${harvestImpact.description}`);
  }

  // Nutrient Replenishment Impact
  const replenishmentImpact = fertilizerRecoveryRules[nutrientReplenishment];
  if (replenishmentImpact) {
    depletionPoints += replenishmentImpact.depletion_impact;
    depletionReasons.push(`Soil replenishment history: ${nutrientReplenishment} was applied (+${replenishmentImpact.depletion_impact} points). ${replenishmentImpact.description}`);
  }

  // Cultivation Duration (Continuous Monoculture Seasons) Impact
  const durationImpact = cultivationDurationRules[cultivationDuration];
  if (durationImpact) {
    depletionPoints += durationImpact.depletion_impact;
    depletionReasons.push(`Land cultivated continuously under same crop for ${cultivationDuration} (+${durationImpact.depletion_impact} points). ${durationImpact.description}`);
  }

  // Nutrient Depletion Risk Mapping
  let nutrientRisk = "Medium";
  if (depletionPoints >= 8) {
    nutrientRisk = "High";
  } else if (depletionPoints <= 3) {
    nutrientRisk = "Low";
  }
  structuredReasoning[0].level = nutrientRisk;

  // 5. Calculate Moisture Stress Risk (Max: 11 + weather mods)
  let moisturePoints = 0;
  const moistureReasons = structuredReasoning[1].factors;

  // Soil Type Impact
  const soilData = soilCharacteristics[soilType];
  if (soilData) {
    let soilPoints = 1; // Default Loamy Soil
    if (soilType.includes("Sandy") || soilType.includes("Laterite") || soilType.includes("Lateritic")) {
      soilPoints = 3;
    } else if (soilType.includes("Red")) {
      soilPoints = 2;
    } else if (soilType.includes("Black") || soilType.includes("Clay")) {
      soilPoints = 0;
    }
    moisturePoints += soilPoints;
    moistureReasons.push(`Soil type is ${soilType} (inherent water retention is ${soilData.moisture_retention}).`);
  }

  // Drainage Impact
  if (drainage === "Water disappears completely") {
    moisturePoints += 3;
    moistureReasons.push(`Rainwater drains rapidly next morning, indicating low storage (+3 points).`);
  } else if (drainage === "Some puddles remain") {
    moisturePoints += 1;
    moistureReasons.push(`Minor puddles remain next morning, showing moderate absorption (+1 point).`);
  } else if (drainage === "Water remains for 2+ days") {
    moisturePoints += 0;
    moistureReasons.push(`Standing water remains for 2+ days, suggesting saturated pools (0 points).`);
  }

  // Irrigation Availability Impact
  const waterImpact = waterAvailabilityRules[waterAvailability];
  if (waterImpact) {
    moisturePoints += waterImpact.stress_impact;
    moistureReasons.push(`Irrigation capacity: ${waterAvailability} (+${waterImpact.stress_impact} points). ${waterImpact.description}`);
  }

  // Weather parameters modifications
  if (weather) {
    if (weather.temperature && weather.temperature > 32) {
      moisturePoints += 1.5;
      moistureReasons.push(`High ambient temperature resolved (${weather.temperature}°C) increases evaporation stress (+1.5 points).`);
    }
    if (weather.humidity && weather.humidity < 40) {
      moisturePoints += 1.0;
      moistureReasons.push(`Low relative humidity (${weather.humidity}%) speeds up soil drying (+1 point).`);
    }
    if (weather.rain && weather.rain > 2.0) {
      moisturePoints -= 2.0;
      moistureReasons.push(`Significant current precipitation forecast (${weather.rain}mm) alleviates stress (-2 points).`);
    }
  }

  let moistureRisk = "Medium";
  if (moisturePoints >= 7) {
    moistureRisk = "High";
  } else if (moisturePoints <= 3) {
    moistureRisk = "Low";
  }
  structuredReasoning[1].level = moistureRisk;

  // 6. Calculate Waterlogging Risk (Max: 8 + weather mods)
  let waterloggingPoints = 0;
  const waterloggingReasons = structuredReasoning[2].factors;

  // Soil Type Impact
  if (soilType.includes("Black") || soilType.includes("Clay")) {
    waterloggingPoints += 3;
    waterloggingReasons.push(`Soil is clay-dominant ${soilType}, which expands and seals surface channels (+3 points).`);
  } else if (soilType.includes("Sandy")) {
    waterloggingPoints += 0;
    waterloggingReasons.push(`Soil is sandy-dominant ${soilType}, facilitating rapid filtration (0 points).`);
  } else {
    waterloggingPoints += 1;
    waterloggingReasons.push(`Soil type is loam-dominant ${soilType} (+1 point).`);
  }

  // Drainage Impact
  if (drainage === "Water remains for 2+ days") {
    waterloggingPoints += 5;
    waterloggingReasons.push(`Field shows standing pools for 2+ days next morning, showing drainage congestion (+5 points).`);
  } else if (drainage === "Some puddles remain") {
    waterloggingPoints += 2;
    waterloggingReasons.push(`Some puddles remain next morning, showing moderate drainage (+2 points).`);
  } else if (drainage === "Water disappears completely") {
    waterloggingPoints += 0;
    waterloggingReasons.push(`Water disappears completely, indicating perfect infiltration (0 points).`);
  }

  // Weather parameters modifications
  if (weather) {
    if (weather.rain && weather.rain > 2.0) {
      waterloggingPoints += 2.0;
      waterloggingReasons.push(`Heavy rainfall forecast (${weather.rain}mm) increases water accumulation hazards (+2 points).`);
    } else {
      waterloggingReasons.push(`Low/No current rainfall (${weather.rain || 0}mm) mitigates saturation hazards.`);
    }
  }

  let waterloggingRisk = "Medium";
  if (waterloggingPoints >= 6) {
    waterloggingRisk = "High";
  } else if (waterloggingPoints <= 2) {
    waterloggingRisk = "Low";
  }
  structuredReasoning[2].level = waterloggingRisk;

  // 7. Calculate Scientific Data-Quality Confidence Score
  let confidence = 100;
  const basedOnList = [];
  const missingList = [];

  // Weather fallback check
  if (latitude && longitude && !isWeatherFallback) {
    basedOnList.push("Live Weather Parameters");
  } else {
    if (isWeatherFallback) {
      confidence -= 10;
      missingList.push("Live Weather Data (Historical Fallback Applied)");
      basedOnList.push("Weather Climatology Lookup");
    }
  }

  // Location Coordinates
  basedOnList.push("Location Coordinates");

  // Penalize based on data quality (Uncertainty)
  if (soilType === "Not Sure") {
    confidence -= 25;
    missingList.push("Soil Type");
  } else {
    basedOnList.push("Soil Type");
  }

  if (drainage === "Not Sure") {
    confidence -= 25;
    missingList.push("Drainage Infiltration Behaviour");
  } else {
    basedOnList.push("Drainage Infiltration Behaviour");
  }

  if (!previousCrop || previousCrop === "Not Sure") {
    confidence -= 25;
    missingList.push("Previous Crop Rotation Record");
  } else {
    basedOnList.push("Previous Crop Rotation Record");
  }

  if (!labValues || Object.keys(labValues).length === 0) {
    confidence -= 25;
    missingList.push("Lab Test Values (pH, Organic Carbon, NPK)");
  }

  // 8. Overwrite/Refine with Lab Values if provided
  if (labValues && Object.keys(labValues).length > 0) {
    basedOnList.push("Lab Test Values");

    const ph = parseFloat(labValues.pH);
    const oc = parseFloat(labValues.OC);
    const n = parseFloat(labValues.N);
    const p = parseFloat(labValues.P);
    const k = parseFloat(labValues.K);

    depletionReasons.push(`--- Laboratory metrics factored ---`);

    if (!isNaN(ph)) {
      if (ph < 6.0) {
        depletionReasons.push(`Lab pH test shows Acidity (pH: ${ph}). Acidic soils restrict Phosphorus uptake.`);
        if (nutrientRisk === "Low") {
          nutrientRisk = "Medium";
          structuredReasoning[0].level = "Medium";
        }
      } else if (ph > 7.8) {
        depletionReasons.push(`Lab pH test shows Alkalinity (pH: ${ph}). Alkaline soils reduce trace mineral absorption.`);
        if (nutrientRisk === "Low") {
          nutrientRisk = "Medium";
          structuredReasoning[0].level = "Medium";
        }
      } else {
        depletionReasons.push(`Lab pH is within optimal neutral range (${ph}).`);
      }
    }

    if (!isNaN(oc)) {
      if (oc < 0.5) {
        depletionReasons.push(`Soil Organic Carbon is deficient at ${oc}% (Critical limit: 0.5%). High nutrient depletion risk confirmed.`);
        nutrientRisk = "High";
        structuredReasoning[0].level = "High";
      } else if (oc >= 0.5 && oc < 0.75) {
        depletionReasons.push(`Soil Organic Carbon is moderate at ${oc}%. Favourable but benefits from manure.`);
      } else {
        depletionReasons.push(`Soil Organic Carbon is excellent at ${oc}% (Limit: >0.75%). Strong microbial activity.`);
      }
    }

    if (!isNaN(n) && !isNaN(p) && !isNaN(k)) {
      const lowN = n < 280;
      const lowP = p < 22;
      const lowK = k < 140;
      const lowNutrients = [];
      if (lowN) lowNutrients.push(`Nitrogen (${n} kg/ha)`);
      if (lowP) lowNutrients.push(`Phosphorus (${p} kg/ha)`);
      if (lowK) lowNutrients.push(`Potassium (${k} kg/ha)`);

      if (lowNutrients.length > 0) {
        depletionReasons.push(`Lab NPK reports indicate deficiencies in: ${lowNutrients.join(', ')}.`);
        nutrientRisk = "High";
        structuredReasoning[0].level = "High";
      } else {
        depletionReasons.push(`Lab NPK values are within sufficient ranges (N:${n}, P:${p}, K:${k} kg/ha).`);
      }
    }
  }

  // Ensure confidence is bounded
  confidence = Math.max(10, Math.min(100, confidence));

  // 9. Calculate Final Soil Condition
  let soilCondition = "Good";
  const riskLevels = [nutrientRisk, moistureRisk, waterloggingRisk];
  const highCount = riskLevels.filter(r => r === "High").length;
  const mediumCount = riskLevels.filter(r => r === "Medium").length;

  if (nutrientRisk === "High" && (moistureRisk === "High" || waterloggingRisk === "High")) {
    soilCondition = "Poor";
  } else if (highCount >= 1) {
    soilCondition = "Needs Improvement";
  } else if (mediumCount >= 2) {
    soilCondition = "Moderate";
  } else if (mediumCount === 1) {
    soilCondition = "Good";
  } else {
    soilCondition = "Excellent";
  }

  // 10. Generate Soil Strengths
  const strengths = [];
  if (soilCharacteristics[soilType]) {
    strengths.push(...soilCharacteristics[soilType].base_strengths);
  }
  if (drainage === "Water disappears completely") {
    strengths.push("Rapid drainage reduces standing waterlogged soil root rot.");
  } else if (drainage === "Water remains for 2+ days") {
    strengths.push("Excellent standing water capacity suitable for wetland rice crops.");
  }
  strengths.push(...locationResolution.strengths);

  const finalStrengths = strengths.slice(0, 4);

  // 11. Recommended Actions
  const recommendations = [];
  const recRules = recommendationRules || { nutrient_depletion_rules: {}, moisture_stress_rules: {}, waterlogging_rules: {} };

  const addRecs = (ruleList, risk) => {
    if (ruleList && ruleList[risk]) {
      ruleList[risk].forEach(r => {
        recommendations.push({
          priority: recommendations.length + 1,
          action: r.action,
          description: r.description
        });
      });
    }
  };

  addRecs(recRules.nutrient_depletion_rules, nutrientRisk);
  addRecs(recRules.moisture_stress_rules, moistureRisk);
  addRecs(recRules.waterlogging_rules, waterloggingRisk);

  if (recommendations.length === 0) {
    recommendations.push({
      priority: 1,
      action: "Maintain Balanced Nutrition",
      description: "Continue applying standard farmyard manure (FYM) mixed with biofertilizers twice a year."
    });
  }

  // 12. Suitable Crops (Top 4)
  const calculatedCrops = [];
  const cropsList = cropSuitabilityRules.base_crop_list || ["Rice", "Wheat", "Maize", "Groundnut", "Sugarcane", "Cotton", "Vegetables", "Pulses"];

  const prevCropData = cropNutrientExtraction[previousCrop];
  const isPrevNitrogenFixing = prevCropData ? prevCropData.is_nitrogen_fixing : false;

  cropsList.forEach(crop => {
    let baseSuit = 75; // Starting base suitability

    const soilMult = cropSuitabilityRules.soil_compatibility[soilType]?.[crop] ?? 1.0;
    const drainMult = cropSuitabilityRules.drainage_compatibility[drainage]?.[crop] ?? 1.0;
    const waterMult = cropSuitabilityRules.water_compatibility[waterAvailability]?.[crop] ?? 1.0;

    let suit = baseSuit * soilMult * drainMult * waterMult;
    let reason = "Matches soil characteristics and water profiles.";

    const currentCropData = cropNutrientExtraction[crop];
    const isCurrentNitrogenFixing = currentCropData ? currentCropData.is_nitrogen_fixing : false;

    if (crop === previousCrop) {
      suit -= 25;
      reason = `Sowing ${crop} again violates crop rotation, increasing pest and disease risks.`;
    } else if (isPrevNitrogenFixing && !isCurrentNitrogenFixing) {
      suit += 10;
      reason = `Benefits from nitrogen left in the soil by the previous nitrogen-fixing legume crop (${previousCrop}).`;
    } else {
      if (crop === "Rice" && drainage === "Water remains for 2+ days") {
        reason = "Excellent match for waterlogged clay conditions required by wetland rice.";
      } else if (crop === "Groundnut" && (soilType.includes("Sandy") || soilType.includes("Red"))) {
        reason = "Sandy/red loamy structure facilitates effortless pegging and easy harvesting.";
      } else if (crop === "Cotton" && (soilType.includes("Black") || soilType.includes("Clay"))) {
        reason = "Deep black cotton soils have strong moisture hold needed for cotton lint maturation.";
      } else if (crop === "Pulses" && waterAvailability === "Rainfed Only") {
        reason = "Highly resilient crop suited to rainfed irrigation constraints.";
      }
    }

    suit = Math.max(10, Math.min(95, Math.round(suit)));

    calculatedCrops.push({
      crop: crop,
      suitability: suit,
      reason: reason
    });
  });

  calculatedCrops.sort((a, b) => b.suitability - a.suitability);
  const topCrops = calculatedCrops.slice(0, 4);

  // Return the API response schema
  const flatReasoning = [];
  structuredReasoning.forEach(sr => {
    flatReasoning.push(...sr.factors);
  });

  return {
    soil_condition: soilCondition,
    confidence: confidence,
    findings: {
      nutrient_depletion_risk: nutrientRisk,
      moisture_stress_risk: moistureRisk,
      waterlogging_risk: waterloggingRisk
    },
    reasoning: flatReasoning,
    structured_reasoning: structuredReasoning,
    strengths: finalStrengths,
    recommendations: recommendations.map(r => `Priority ${r.priority}: ${r.action} - ${r.description}`),
    suitable_crops: topCrops,
    basedOn: basedOnList,
    missing: missingList,
    weather: {
      temperature: weather.temperature,
      humidity: weather.humidity,
      rain: weather.rain,
      source: weather.source
    }
  };
}

// REST Endpoints
app.post('/api/analyze', async (req, res) => {
  try {
    const result = await performAnalysis(req.body);
    return res.json(result);
  } catch (error) {
    console.error("API error during analysis:", error);
    return res.status(500).json({ error: "Failed to analyze soil. Check payload inputs." });
  }
});

app.post('/api/upload', upload.single('soilCard'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    return res.json({
      message: "Soil Health Card uploaded successfully. Detailed lab analysis coming soon.",
      fileName: req.file.filename,
      extractedValues: null
    });
  } catch (error) {
    console.error("API error during upload:", error);
    return res.status(500).json({ error: error.message || "Failed to process file." });
  }
});

// User-scoped History Log Endpoints
app.get('/api/history', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || 'default_sandbox';
    const filePath = getUserHistoryFilePath(userId);
    
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return res.json(JSON.parse(data));
    }
    return res.json([]);
  } catch (error) {
    console.error("Failed to read history database:", error);
    return res.status(500).json({ error: "Failed to read history logs." });
  }
});

app.post('/api/history', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || 'default_sandbox';
    const filePath = getUserHistoryFilePath(userId);
    const newItem = req.body;
    
    let history = [];
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      history = JSON.parse(data);
    }
    
    // Check duplicate
    const exists = history.some(item => item.id === newItem.id);
    if (!exists) {
      history.unshift(newItem);
      fs.writeFileSync(filePath, JSON.stringify(history, null, 2), 'utf8');
    }
    
    return res.json({ message: "Report saved to user history database." });
  } catch (error) {
    console.error("Failed to save history:", error);
    return res.status(500).json({ error: "Failed to log report history." });
  }
});

app.post('/api/history/clear', (req, res) => {
  try {
    const userId = req.headers['x-user-id'] || 'default_sandbox';
    const filePath = getUserHistoryFilePath(userId);
    
    if (fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([]), 'utf8');
    }
    return res.json({ message: "User history database cleared." });
  } catch (error) {
    console.error("Failed to clear history:", error);
    return res.status(500).json({ error: "Failed to clear user history database." });
  }
});

app.post('/api/ocr-log', (req, res) => {
  try {
    const { text } = req.body;
    fs.writeFileSync(path.join(__dirname, 'ocr_debug.txt'), text || '', 'utf8');
    console.log("[OCR DEBUG] Logged OCR text to ocr_debug.txt");
    return res.json({ message: "OCR text logged successfully." });
  } catch (error) {
    console.error("Failed to log OCR text:", error);
    return res.status(500).json({ error: "Failed to log OCR text." });
  }
});

// Fallback HTML router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AgriPulse-360 Soil Health server running at http://localhost:${PORT}`);
});
