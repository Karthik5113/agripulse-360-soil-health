// ==========================================================================
// AGRIPULSE-360 SOIL HEALTH FRONTEND CONTROLLER (UPGRADED)
// ==========================================================================

// Global configuration of local rules (mirrors backend database JSON structure)
const FALLBACK_RULES = {
  soilCharacteristics: {
    "Black Cotton Soil": {
      "moisture_retention": "High",
      "drainage_speed": "Slow",
      "base_strengths": [
        "Extremely high moisture retention capacity, mitigating minor dry spells",
        "High clay content with high calcium and magnesium exchange potential"
      ]
    },
    "Red Loam": {
      "moisture_retention": "Medium",
      "drainage_speed": "Moderate",
      "base_strengths": [
        "Excellent soil crumb structure providing robust root anchoring",
        "Balanced water-air pore ratios reducing risk of root suffocation"
      ]
    },
    "Sandy Loam": {
      "moisture_retention": "Medium-Low",
      "drainage_speed": "Moderate-Fast",
      "base_strengths": [
        "Very easy to till, reducing tractor fuel consumption",
        "Favourable for root vegetables and tuber pegging cycles"
      ]
    },
    "Clay Loam": {
      "moisture_retention": "Medium-High",
      "drainage_speed": "Moderate-Slow",
      "base_strengths": [
        "Strong nutrient buffer capacity, holding fertilizers in place",
        "Sustained moisture release during plant reproductive stages"
      ]
    },
    "Alluvial Soil": {
      "moisture_retention": "Medium-High",
      "drainage_speed": "Moderate",
      "base_strengths": [
        "Highly fertile deposition layers rich in potash and phosphoric acid",
        "Extremely adaptable to intensive crop rotations and double-cropping"
      ]
    },
    "Lateritic Soil": {
      "moisture_retention": "Low",
      "drainage_speed": "Fast",
      "base_strengths": [
        "Rich in iron oxides and kaolinite, preventing standard soil compaction",
        "Strong drainage profile preventing surface ponding during heavy monsoons"
      ]
    },
    "Black Soil": {
      "moisture_retention": "High",
      "drainage_speed": "Slow",
      "base_strengths": ["Excellent moisture retention capability", "High clay content with high nutrient holding capacity"]
    },
    "Red Soil": {
      "moisture_retention": "Medium-Low",
      "drainage_speed": "Moderate-Fast",
      "base_strengths": ["Excellent aeration for strong root development", "Favourable soil structure preventing root rot"]
    },
    "Loamy Soil": {
      "moisture_retention": "Medium-High",
      "drainage_speed": "Moderate",
      "base_strengths": ["Balanced soil texture (sand, silt, and clay mix)", "High natural fertility and organic matter potential", "Excellent aeration and water retention balance"]
    },
    "Sandy Soil": {
      "moisture_retention": "Low",
      "drainage_speed": "Very Fast",
      "base_strengths": ["Extremely easy to till and cultivate", "Rapid water infiltration preventing waterlogging"]
    },
    "Laterite Soil": {
      "moisture_retention": "Medium-Low",
      "drainage_speed": "Moderate-Fast",
      "base_strengths": ["Rich in iron oxides", "Good drainage profile reducing waterlogging risks"]
    },
    "Not Sure": {
      "moisture_retention": "Medium",
      "drainage_speed": "Moderate",
      "base_strengths": ["Adaptable cultivation characteristics suitable for multi-crop testing"]
    }
  },
  cropNutrientExtraction: {
    "Banana": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Phosphorus"], "score_impact": 3 },
    "Barley": { "extraction_level": "Medium-High", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 2 },
    "Blackgram (Urad)": { "extraction_level": "Low", "primary_depleted": [], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Castor": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 2 },
    "Chickpea (Gram)": { "extraction_level": "Low", "primary_depleted": [], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Chili (Chilli)": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Calcium"], "score_impact": 2 },
    "Coconut": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Chlorine"], "score_impact": 2 },
    "Coffee": { "extraction_level": "Medium-High", "primary_depleted": ["Nitrogen", "Potassium", "Magnesium"], "score_impact": 2 },
    "Cotton": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Zinc"], "score_impact": 3 },
    "Garlic": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Sulfur"], "score_impact": 1 },
    "Ginger": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 3 },
    "Groundnut": { "extraction_level": "Medium", "primary_depleted": ["Phosphorus", "Calcium", "Magnesium"], "score_impact": 2 },
    "Jute": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Calcium"], "score_impact": 3 },
    "Maize": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Zinc"], "score_impact": 3 },
    "Mango": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Iron"], "score_impact": 2 },
    "Mungbean (Green Gram)": { "extraction_level": "Low", "primary_depleted": [], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Mustard": { "extraction_level": "Medium-High", "primary_depleted": ["Nitrogen", "Sulfur", "Boron"], "score_impact": 2 },
    "Onion": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Sulfur"], "score_impact": 1 },
    "Pearl Millet (Bajra)": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Zinc"], "score_impact": 2 },
    "Pigeonpea (Tur)": { "extraction_level": "Low", "primary_depleted": [], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Potato": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 3 },
    "Pulses (General)": { "extraction_level": "Low", "primary_depleted": [], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Ragi (Finger Millet)": { "extraction_level": "Low-Medium", "primary_depleted": ["Nitrogen", "Calcium"], "score_impact": 1 },
    "Rice": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 3 },
    "Sesame (Til)": { "extraction_level": "Low-Medium", "primary_depleted": ["Nitrogen", "Phosphorus", "Sulfur"], "score_impact": 1 },
    "Sorghum (Jowar)": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium"], "score_impact": 2 },
    "Soybean": { "extraction_level": "Low", "primary_depleted": ["Phosphorus", "Sulfur"], "is_nitrogen_fixing": true, "score_impact": -1 },
    "Sugarcane": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Sulfur"], "score_impact": 3 },
    "Sunflower": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Boron"], "score_impact": 3 },
    "Tea": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Zinc"], "score_impact": 3 },
    "Tobacco": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Calcium"], "score_impact": 3 },
    "Tomato": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Potassium", "Calcium"], "score_impact": 3 },
    "Turmeric": { "extraction_level": "High", "primary_depleted": ["Nitrogen", "Phosphorus", "Potassium"], "score_impact": 3 },
    "Vegetables (General)": { "extraction_level": "Medium", "primary_depleted": ["Nitrogen", "Potassium", "Boron"], "score_impact": 2 },
    "Wheat": { "extraction_level": "Medium-High", "primary_depleted": ["Nitrogen", "Phosphorus", "Zinc"], "score_impact": 2 }
  },
  fertilizerRecoveryRules: {
    "Organic Manure": { "depletion_impact": 1, "organic_matter_benefit": "High", "description": "Organic Manure replenishes long-term organic carbon and improves soil structure." },
    "Chemical Fertilizer": { "depletion_impact": 2, "organic_matter_benefit": "None", "description": "Chemical fertilizers supply immediate NPK but do not build soil structure or organic matter." },
    "Both": { "depletion_impact": 0, "organic_matter_benefit": "High", "description": "Combining organic manure and chemical fertilizers provides both immediate nutrients and long-term soil health." },
    "Nothing Added": { "depletion_impact": 4, "organic_matter_benefit": "None", "description": "No nutrients were returned to the soil, leading to severe depletion." }
  },
  harvestPerformanceRules: {
    "Very Good": { "depletion_impact": 1, "description": "High harvest yields indicate high nutrient extraction, but suggest baseline fertile soil conditions." },
    "Good": { "depletion_impact": 1, "description": "Good harvest yields indicate normal nutrient extraction and healthy baseline fertility." },
    "Average": { "depletion_impact": 2, "description": "Average harvest yields suggest moderate crop performance and gradual nutrient depletion." },
    "Poor": { "depletion_impact": 3, "description": "Poor harvest yields indicate potential soil nutrient fatigue and structural depletion." },
    "Very Poor": { "depletion_impact": 3, "description": "Very poor harvest yields strongly signal highly depleted or fatigued soil conditions." }
  },
  cultivationDurationRules: {
    "1 Season": { "depletion_impact": 0, "description": "Growing the same crop for 1 season has minimal cumulative monoculture impact." },
    "2 Seasons": { "depletion_impact": 1, "description": "Growing the same crop for 2 consecutive seasons begins to tap into specific soil nutrient reserves." },
    "3 Seasons": { "depletion_impact": 2, "description": "Growing the same crop for 3 consecutive seasons causes steady monoculture depletion and increases pest build-up risk." },
    "4+ Seasons": { "depletion_impact": 4, "description": "Growing the same crop continuously for 4 or more seasons causes intense soil fatigue, specific nutrient depletion, and severe pest pressure." }
  },
  waterAvailabilityRules: {
    "Can Irrigate Anytime": { "stress_impact": 0, "description": "Continuous irrigation capability ensures low moisture stress risk." },
    "Limited Water": { "stress_impact": 2, "description": "Restricted irrigation frequency increases vulnerability to moisture stress during dry spells." },
    "Rainfed Only": { "stress_impact": 4, "description": "Complete reliance on seasonal rainfall exposes the field to high moisture stress risk." }
  },
  cropSuitabilityRules: {
    "base_crop_list": [
      "Banana", "Barley", "Blackgram (Urad)", "Castor", "Chickpea (Gram)", "Chili (Chilli)", 
      "Coconut", "Coffee", "Cotton", "Garlic", "Ginger", "Groundnut", "Jute", "Maize", 
      "Mango", "Mungbean (Green Gram)", "Mustard", "Onion", "Pearl Millet (Bajra)", "Pigeonpea (Tur)", 
      "Potato", "Pulses (General)", "Ragi (Finger Millet)", "Rice", "Sesame (Til)", "Sorghum (Jowar)", 
      "Soybean", "Sugarcane", "Sunflower", "Tea", "Tobacco", "Tomato", "Turmeric", 
      "Vegetables (General)", "Wheat"
    ],
    "soil_compatibility": {
      "Black Cotton Soil": { "Banana": 1.1, "Barley": 0.8, "Blackgram (Urad)": 1.0, "Castor": 0.9, "Chickpea (Gram)": 1.1, "Chili (Chilli)": 0.8, "Coconut": 0.6, "Coffee": 0.3, "Cotton": 1.4, "Garlic": 0.8, "Ginger": 0.5, "Groundnut": 0.5, "Jute": 0.8, "Maize": 0.9, "Mango": 0.8, "Mungbean (Green Gram)": 1.0, "Mustard": 0.9, "Onion": 0.7, "Pearl Millet (Bajra)": 0.8, "Pigeonpea (Tur)": 1.1, "Potato": 0.6, "Pulses (General)": 1.0, "Ragi (Finger Millet)": 0.6, "Rice": 0.7, "Sesame (Til)": 0.8, "Sorghum (Jowar)": 1.1, "Soybean": 1.2, "Sugarcane": 1.1, "Sunflower": 1.0, "Tea": 0.2, "Tobacco": 0.9, "Tomato": 0.8, "Turmeric": 0.6, "Vegetables (General)": 0.7, "Wheat": 1.1 },
      "Red Loam": { "Banana": 0.9, "Barley": 1.0, "Blackgram (Urad)": 1.1, "Castor": 1.1, "Chickpea (Gram)": 1.0, "Chili (Chilli)": 1.2, "Coconut": 0.9, "Coffee": 1.1, "Cotton": 0.8, "Garlic": 1.0, "Ginger": 1.1, "Groundnut": 1.2, "Jute": 0.9, "Maize": 1.1, "Mango": 1.1, "Mungbean (Green Gram)": 1.1, "Mustard": 0.9, "Onion": 1.1, "Pearl Millet (Bajra)": 1.1, "Pigeonpea (Tur)": 1.2, "Potato": 1.0, "Pulses (General)": 1.1, "Ragi (Finger Millet)": 1.2, "Rice": 0.5, "Sesame (Til)": 1.1, "Sorghum (Jowar)": 1.0, "Soybean": 1.0, "Sugarcane": 0.8, "Sunflower": 1.0, "Tea": 0.8, "Tobacco": 0.8, "Tomato": 1.1, "Turmeric": 1.1, "Vegetables (General)": 1.1, "Wheat": 1.0 },
      "Sandy Loam": { "Banana": 0.8, "Barley": 0.9, "Blackgram (Urad)": 1.0, "Castor": 1.1, "Chickpea (Gram)": 0.9, "Chili (Chilli)": 1.1, "Coconut": 1.0, "Coffee": 0.8, "Cotton": 0.7, "Garlic": 1.1, "Ginger": 1.2, "Groundnut": 1.2, "Jute": 0.8, "Maize": 0.9, "Mango": 1.0, "Mungbean (Green Gram)": 1.0, "Mustard": 1.0, "Onion": 1.2, "Pearl Millet (Bajra)": 1.2, "Pigeonpea (Tur)": 1.0, "Potato": 1.2, "Pulses (General)": 1.0, "Ragi (Finger Millet)": 1.1, "Rice": 0.3, "Sesame (Til)": 1.2, "Sorghum (Jowar)": 0.9, "Soybean": 0.8, "Sugarcane": 0.6, "Sunflower": 0.9, "Tea": 0.6, "Tobacco": 0.9, "Tomato": 1.1, "Turmeric": 1.2, "Vegetables (General)": 1.1, "Wheat": 0.8 },
      "Clay Loam": { "Banana": 1.2, "Barley": 1.1, "Blackgram (Urad)": 0.9, "Castor": 0.9, "Chickpea (Gram)": 1.0, "Chili (Chilli)": 0.9, "Coconut": 0.8, "Coffee": 0.5, "Cotton": 1.0, "Garlic": 0.9, "Ginger": 0.8, "Groundnut": 0.7, "Jute": 1.1, "Maize": 1.0, "Mango": 0.9, "Mungbean (Green Gram)": 0.9, "Mustard": 0.9, "Onion": 0.8, "Pearl Millet (Bajra)": 0.9, "Pigeonpea (Tur)": 0.9, "Potato": 0.8, "Pulses (General)": 0.9, "Ragi (Finger Millet)": 0.8, "Rice": 1.1, "Sesame (Til)": 0.9, "Sorghum (Jowar)": 0.9, "Soybean": 1.1, "Sugarcane": 1.1, "Sunflower": 1.1, "Tea": 0.4, "Tobacco": 0.9, "Tomato": 0.9, "Turmeric": 0.8, "Vegetables (General)": 0.9, "Wheat": 1.1 },
      "Alluvial Soil": { "Banana": 1.2, "Barley": 1.2, "Blackgram (Urad)": 1.1, "Castor": 1.0, "Chickpea (Gram)": 1.1, "Chili (Chilli)": 1.2, "Coconut": 1.0, "Coffee": 0.6, "Cotton": 1.0, "Garlic": 1.2, "Ginger": 1.1, "Groundnut": 0.9, "Jute": 1.3, "Maize": 1.2, "Mango": 1.1, "Mungbean (Green Gram)": 1.1, "Mustard": 1.2, "Onion": 1.2, "Pearl Millet (Bajra)": 1.0, "Pigeonpea (Tur)": 1.1, "Potato": 1.2, "Pulses (General)": 1.1, "Ragi (Finger Millet)": 1.0, "Rice": 1.1, "Sesame (Til)": 1.1, "Sorghum (Jowar)": 1.1, "Soybean": 1.1, "Sugarcane": 1.2, "Sunflower": 1.1, "Tea": 0.5, "Tobacco": 1.1, "Tomato": 1.2, "Turmeric": 1.1, "Vegetables (General)": 1.3, "Wheat": 1.3 },
      "Lateritic Soil": { "Banana": 0.7, "Barley": 0.7, "Blackgram (Urad)": 0.9, "Castor": 0.9, "Chickpea (Gram)": 0.8, "Chili (Chilli)": 0.9, "Coconut": 1.1, "Coffee": 1.2, "Cotton": 0.6, "Garlic": 0.7, "Ginger": 0.9, "Groundnut": 0.9, "Jute": 0.6, "Maize": 0.8, "Mango": 1.1, "Mungbean (Green Gram)": 0.9, "Mustard": 0.7, "Onion": 0.8, "Pearl Millet (Bajra)": 1.0, "Pigeonpea (Tur)": 1.0, "Potato": 0.7, "Pulses (General)": 0.9, "Ragi (Finger Millet)": 1.1, "Rice": 0.7, "Sesame (Til)": 0.9, "Sorghum (Jowar)": 0.9, "Soybean": 0.8, "Sugarcane": 0.6, "Sunflower": 0.8, "Tea": 1.2, "Tobacco": 0.7, "Tomato": 0.8, "Turmeric": 0.9, "Vegetables (General)": 0.8, "Wheat": 0.6 },
      "Black Soil": { "Banana": 1.1, "Barley": 0.8, "Blackgram (Urad)": 1.0, "Castor": 0.9, "Chickpea (Gram)": 1.1, "Chili (Chilli)": 0.8, "Coconut": 0.6, "Coffee": 0.3, "Cotton": 1.3, "Garlic": 0.8, "Ginger": 0.5, "Groundnut": 0.5, "Jute": 0.8, "Maize": 0.9, "Mango": 0.8, "Mungbean (Green Gram)": 1.0, "Mustard": 0.9, "Onion": 0.7, "Pearl Millet (Bajra)": 0.8, "Pigeonpea (Tur)": 1.1, "Potato": 0.6, "Pulses (General)": 1.0, "Ragi (Finger Millet)": 0.6, "Rice": 0.7, "Sesame (Til)": 0.8, "Sorghum (Jowar)": 1.1, "Soybean": 1.1, "Sugarcane": 1.0, "Sunflower": 1.0, "Tea": 0.2, "Tobacco": 0.9, "Tomato": 0.8, "Turmeric": 0.6, "Vegetables (General)": 0.7, "Wheat": 1.0 },
      "Red Soil": { "Banana": 0.8, "Barley": 0.9, "Blackgram (Urad)": 1.0, "Castor": 1.1, "Chickpea (Gram)": 0.9, "Chili (Chilli)": 1.1, "Coconut": 0.9, "Coffee": 1.0, "Cotton": 0.7, "Garlic": 0.9, "Ginger": 1.0, "Groundnut": 1.1, "Jute": 0.8, "Maize": 1.0, "Mango": 1.1, "Mungbean (Green Gram)": 1.0, "Mustard": 0.8, "Onion": 1.0, "Pearl Millet (Bajra)": 1.1, "Pigeonpea (Tur)": 1.1, "Potato": 0.9, "Pulses (General)": 1.0, "Ragi (Finger Millet)": 1.1, "Rice": 0.4, "Sesame (Til)": 1.0, "Sorghum (Jowar)": 1.0, "Soybean": 0.9, "Sugarcane": 0.7, "Sunflower": 0.9, "Tea": 0.8, "Tobacco": 0.8, "Tomato": 1.0, "Turmeric": 1.0, "Vegetables (General)": 0.9, "Wheat": 0.8 },
      "Loamy Soil": { "Banana": 1.2, "Barley": 1.1, "Blackgram (Urad)": 1.1, "Castor": 1.1, "Chickpea (Gram)": 1.1, "Chili (Chilli)": 1.2, "Coconut": 1.0, "Coffee": 0.8, "Cotton": 1.0, "Garlic": 1.1, "Ginger": 1.1, "Groundnut": 1.1, "Jute": 1.1, "Maize": 1.1, "Mango": 1.1, "Mungbean (Green Gram)": 1.1, "Mustard": 1.1, "Onion": 1.2, "Pearl Millet (Bajra)": 1.0, "Pigeonpea (Tur)": 1.1, "Potato": 1.1, "Pulses (General)": 1.1, "Ragi (Finger Millet)": 1.0, "Rice": 0.8, "Sesame (Til)": 1.1, "Sorghum (Jowar)": 1.1, "Soybean": 1.0, "Sugarcane": 1.0, "Sunflower": 1.1, "Tea": 0.7, "Tobacco": 1.0, "Tomato": 1.2, "Turmeric": 1.1, "Vegetables (General)": 1.2, "Wheat": 1.1 },
      "Sandy Soil": { "Banana": 0.5, "Barley": 0.7, "Blackgram (Urad)": 0.8, "Castor": 1.0, "Chickpea (Gram)": 0.7, "Chili (Chilli)": 0.8, "Coconut": 0.9, "Coffee": 0.4, "Cotton": 0.4, "Garlic": 0.8, "Ginger": 0.9, "Groundnut": 1.1, "Jute": 0.5, "Maize": 0.7, "Mango": 0.7, "Mungbean (Green Gram)": 0.8, "Mustard": 0.8, "Onion": 0.9, "Pearl Millet (Bajra)": 1.1, "Pigeonpea (Tur)": 0.8, "Potato": 1.0, "Pulses (General)": 0.8, "Ragi (Finger Millet)": 0.9, "Rice": 0.1, "Sesame (Til)": 1.1, "Sorghum (Jowar)": 0.8, "Soybean": 0.6, "Sugarcane": 0.3, "Sunflower": 0.7, "Tea": 0.3, "Tobacco": 0.6, "Tomato": 0.8, "Turmeric": 0.9, "Vegetables (General)": 0.8, "Wheat": 0.5 },
      "Laterite Soil": { "Banana": 0.7, "Barley": 0.7, "Blackgram (Urad)": 0.9, "Castor": 0.9, "Chickpea (Gram)": 0.8, "Chili (Chilli)": 0.9, "Coconut": 1.1, "Coffee": 1.1, "Cotton": 0.6, "Garlic": 0.7, "Ginger": 0.9, "Groundnut": 0.9, "Jute": 0.6, "Maize": 0.8, "Mango": 1.1, "Mungbean (Green Gram)": 0.9, "Mustard": 0.7, "Onion": 0.8, "Pearl Millet (Bajra)": 1.0, "Pigeonpea (Tur)": 1.0, "Potato": 0.7, "Pulses (General)": 0.9, "Ragi (Finger Millet)": 1.0, "Sorghum": 0.8, "Soybean": 0.8, "Sugarcane": 0.6, "Sunflower": 0.8, "Tea": 1.1, "Tobacco": 0.7, "Tomato": 0.8, "Turmeric": 0.9, "Vegetables (General)": 0.8, "Wheat": 0.6 },
      "Not Sure": { "Banana": 0.8, "Barley": 0.8, "Blackgram (Urad)": 0.8, "Castor": 0.8, "Chickpea (Gram)": 0.8, "Chili (Chilli)": 0.8, "Coconut": 0.8, "Coffee": 0.8, "Cotton": 0.8, "Garlic": 0.8, "Ginger": 0.8, "Groundnut": 0.8, "Jute": 0.8, "Maize": 0.8, "Mango": 0.8, "Mungbean (Green Gram)": 0.8, "Mustard": 0.8, "Onion": 0.8, "Pearl Millet (Bajra)": 0.8, "Pigeonpea (Tur)": 0.8, "Potato": 0.8, "Pulses (General)": 0.8, "Ragi (Finger Millet)": 0.8, "Rice": 0.8, "Sesame (Til)": 0.8, "Sorghum (Jowar)": 0.8, "Soybean": 0.8, "Sugarcane": 0.8, "Sunflower": 0.8, "Tea": 0.8, "Tobacco": 0.8, "Tomato": 0.8, "Turmeric": 0.8, "Vegetables (General)": 0.8, "Wheat": 0.8 }
    },
    "drainage_compatibility": {
      "Water disappears completely": { "Banana": 0.6, "Barley": 1.1, "Blackgram (Urad)": 1.2, "Castor": 1.2, "Chickpea (Gram)": 1.2, "Chili (Chilli)": 1.1, "Coconut": 1.1, "Coffee": 1.1, "Cotton": 1.1, "Garlic": 1.1, "Ginger": 1.2, "Groundnut": 1.2, "Jute": 0.7, "Maize": 1.1, "Mango": 1.1, "Mungbean (Green Gram)": 1.2, "Mustard": 1.1, "Onion": 1.1, "Pearl Millet (Bajra)": 1.2, "Pigeonpea (Tur)": 1.2, "Potato": 1.2, "Pulses (General)": 1.2, "Ragi (Finger Millet)": 1.2, "Rice": 0.3, "Sesame (Til)": 1.2, "Sorghum (Jowar)": 1.1, "Soybean": 1.1, "Sugarcane": 0.6, "Sunflower": 1.1, "Tea": 1.2, "Tobacco": 1.1, "Tomato": 1.1, "Turmeric": 1.2, "Vegetables (General)": 1.1, "Wheat": 1.1 },
      "Some puddles remain": { "Banana": 1.0, "Barley": 1.0, "Blackgram (Urad)": 1.0, "Castor": 1.0, "Chickpea (Gram)": 1.0, "Chili (Chilli)": 1.0, "Coconut": 1.0, "Coffee": 0.9, "Cotton": 0.9, "Garlic": 1.0, "Ginger": 1.0, "Groundnut": 0.9, "Jute": 1.0, "Maize": 1.0, "Mango": 1.0, "Mungbean (Green Gram)": 1.0, "Mustard": 1.0, "Onion": 1.0, "Pearl Millet (Bajra)": 1.0, "Pigeonpea (Tur)": 1.0, "Potato": 0.9, "Pulses (General)": 1.0, "Ragi (Finger Millet)": 0.9, "Rice": 0.9, "Sesame (Til)": 1.0, "Sorghum (Jowar)": 1.0, "Soybean": 1.0, "Sugarcane": 1.0, "Sunflower": 1.0, "Tea": 0.8, "Tobacco": 1.0, "Tomato": 1.0, "Turmeric": 1.0, "Vegetables (General)": 1.0, "Wheat": 1.0 },
      "Water remains for 2+ days": { "Banana": 1.2, "Barley": 0.4, "Blackgram (Urad)": 0.3, "Castor": 0.3, "Chickpea (Gram)": 0.3, "Chili (Chilli)": 0.4, "Coconut": 0.7, "Coffee": 0.2, "Cotton": 0.3, "Garlic": 0.4, "Ginger": 0.3, "Groundnut": 0.3, "Jute": 1.2, "Maize": 0.4, "Mango": 0.6, "Mungbean (Green Gram)": 0.3, "Mustard": 0.3, "Onion": 0.4, "Pearl Millet (Bajra)": 0.3, "Pigeonpea (Tur)": 0.3, "Potato": 0.3, "Pulses (General)": 0.3, "Ragi (Finger Millet)": 0.4, "Rice": 1.4, "Sesame (Til)": 0.3, "Sorghum (Jowar)": 0.4, "Soybean": 0.4, "Sugarcane": 1.1, "Sunflower": 0.4, "Tea": 0.2, "Tobacco": 0.3, "Tomato": 0.4, "Turmeric": 0.3, "Vegetables (General)": 0.4, "Wheat": 0.4 },
      "Not Sure": { "Banana": 0.8, "Barley": 0.8, "Blackgram (Urad)": 0.8, "Castor": 0.8, "Chickpea (Gram)": 0.8, "Chili (Chilli)": 0.8, "Coconut": 0.8, "Coffee": 0.8, "Cotton": 0.8, "Garlic": 0.8, "Ginger": 0.8, "Groundnut": 0.8, "Jute": 0.8, "Maize": 0.8, "Mango": 0.8, "Mungbean (Green Gram)": 0.8, "Mustard": 0.8, "Onion": 0.8, "Pearl Millet (Bajra)": 0.8, "Pigeonpea (Tur)": 0.8, "Potato": 0.8, "Pulses (General)": 0.8, "Ragi (Finger Millet)": 0.8, "Rice": 0.8, "Sesame (Til)": 0.8, "Sorghum (Jowar)": 0.8, "Soybean": 0.8, "Sugarcane": 0.8, "Sunflower": 0.8, "Tea": 0.8, "Tobacco": 0.8, "Tomato": 0.8, "Turmeric": 0.8, "Vegetables (General)": 0.8, "Wheat": 0.8 }
    },
    "water_compatibility": {
      "Can Irrigate Anytime": { "Banana": 1.3, "Barley": 1.1, "Blackgram (Urad)": 0.9, "Castor": 1.0, "Chickpea (Gram)": 0.9, "Chili (Chilli)": 1.1, "Coconut": 1.2, "Coffee": 1.1, "Cotton": 1.1, "Garlic": 1.1, "Ginger": 1.2, "Groundnut": 1.0, "Jute": 1.2, "Maize": 1.1, "Mango": 1.1, "Mungbean (Green Gram)": 0.9, "Mustard": 1.1, "Sunflower": 1.1, "Onion": 1.1, "Garlic": 1.1, "Pearl Millet (Bajra)": 0.9, "Pigeonpea (Tur)": 0.9, "Potato": 1.1, "Pulses (General)": 0.9, "Ragi (Finger Millet)": 0.9, "Rice": 1.3, "Sesame (Til)": 0.9, "Sorghum (Jowar)": 0.9, "Soybean": 1.0, "Sugarcane": 1.3, "Tea": 1.2, "Tobacco": 1.1, "Tomato": 1.1, "Turmeric": 1.2, "Vegetables (General)": 1.1, "Wheat": 1.1 },
      "Limited Water": { "Banana": 0.7, "Barley": 1.0, "Blackgram (Urad)": 1.1, "Castor": 1.1, "Chickpea (Gram)": 1.1, "Chili (Chilli)": 0.9, "Coconut": 0.8, "Coffee": 0.9, "Cotton": 0.9, "Garlic": 0.9, "Ginger": 0.9, "Groundnut": 1.1, "Jute": 0.8, "Maize": 0.9, "Mango": 0.9, "Mungbean (Green Gram)": 1.1, "Mustard": 0.9, "Sunflower": 0.9, "Onion": 0.9, "Garlic": 0.9, "Pearl Millet (Bajra)": 1.1, "Pigeonpea (Tur)": 1.1, "Potato": 0.9, "Pulses (General)": 1.1, "Ragi (Finger Millet)": 1.1, "Rice": 0.6, "Sesame (Til)": 1.1, "Sorghum (Jowar)": 1.1, "Soybean": 1.0, "Sugarcane": 0.7, "Tea": 0.8, "Tobacco": 0.9, "Tomato": 0.9, "Turmeric": 0.9, "Vegetables (General)": 0.9, "Wheat": 0.9 },
      "Rainfed Only": { "Banana": 0.2, "Barley": 0.7, "Blackgram (Urad)": 1.2, "Castor": 1.1, "Chickpea (Gram)": 1.2, "Chili (Chilli)": 0.5, "Coconut": 0.5, "Coffee": 0.5, "Cotton": 0.6, "Garlic": 0.5, "Ginger": 0.5, "Groundnut": 0.8, "Jute": 0.4, "Maize": 0.6, "Mango": 0.7, "Mungbean (Green Gram)": 1.2, "Mustard": 0.7, "Sunflower": 0.7, "Onion": 0.5, "Garlic": 0.5, "Pearl Millet (Bajra)": 1.2, "Pigeonpea (Tur)": 1.2, "Potato": 0.5, "Pulses (General)": 1.2, "Ragi (Finger Millet)": 1.3, "Rice": 0.2, "Sesame (Til)": 1.2, "Sorghum (Jowar)": 1.2, "Soybean": 0.9, "Sugarcane": 0.2, "Tea": 0.5, "Tobacco": 0.5, "Tomato": 0.5, "Turmeric": 0.5, "Vegetables (General)": 0.5, "Wheat": 0.5 }
    }
  },
  recommendationRules: {
    "nutrient_depletion_rules": {
      "High": [
        { "priority": 1, "action": "Apply Organic Manure", "description": "Add 5-10 tons of well-decomposed farmyard manure or compost per acre to replenish soil organic carbon." },
        { "priority": 2, "action": "Grow Pulse Crop", "description": "Incorporate nitrogen-fixing leguminous pulse crops (like Chickpea or Pigeonpea) in the next cultivation cycle." },
        { "priority": 3, "action": "Improve Soil Organic Matter", "description": "Practice green manuring (sowing Sunnhemp or Dhaincha and ploughing it back) to enrich soil nutrients naturally." }
      ],
      "Medium": [
        { "priority": 1, "action": "Incorporate Crop Residues", "description": "Avoid burning crop stubble; instead, shred and mix residues back into the soil to decompose." },
        { "priority": 2, "action": "Practice Crop Rotation", "description": "Rotate deep-rooted crops with shallow-rooted crops to balance nutrient extraction across soil layers." },
        { "priority": 3, "action": "Use Biofertilizers", "description": "Apply Azotobacter or Rhizobium cultures to enhance natural nitrogen fixation." }
      ],
      "Low": [
        { "priority": 1, "action": "Maintain Balanced Fertilization", "description": "Continue applying a balanced mix of organic and inorganic fertilizers based on general crop recommendations." }
      ]
    },
    "moisture_stress_rules": {
      "High": [
        { "priority": 1, "action": "Implement Drip Irrigation", "description": "Use micro-irrigation systems to deliver water directly to the plant root zones, saving water." },
        { "priority": 2, "action": "Apply Organic Mulching", "description": "Spread a 2-3 inch layer of dry leaves or crop straw around plants to reduce soil evaporation." },
        { "priority": 3, "action": "Cultivate Drought-Tolerant Varieties", "description": "Select short-duration and drought-hardy crop varieties recommended for dry regions." }
      ],
      "Medium": [
        { "priority": 1, "action": "Adopt Conservation Tillage", "description": "Reduce tillage passes to maintain soil cover and preserve soil structure and moisture." },
        { "priority": 2, "action": "Apply Compost to Improve Retention", "description": "Incorporate compost to increase the soil's water holding capacity." }
      ],
      "Low": []
    },
    "waterlogging_rules": {
      "High": [
        { "priority": 1, "action": "Create Raised Planting Beds", "description": "Cultivate crops on ridges or raised beds to keep root systems elevated above saturated soil." },
        { "priority": 2, "action": "Improve Drainage Channels", "description": "Excavate peripheral drainage ditches to steer excess water away from the cultivated field." }
      ],
      "Medium": [
        { "priority": 1, "action": "Monitor Drainage after Heavy Rains", "description": "Ensure temporary channels are clear of debris to prevent standing water." }
      ],
      "Low": []
    }
  },
  districtSoilMapping: {
    "Belagavi": {
      "district": "Belagavi",
      "latitude": 15.8497,
      "longitude": 74.4977,
      "zone": "Northern Transition Zone",
      "defaultSoil": "Black Cotton Soil",
      "strengths": [
        "Beneficial temperature transition for Kharif & Rabi cycles",
        "Good water runoff profiles in hilly sector boundaries"
      ]
    },
    "Bengaluru": {
      "district": "Bengaluru",
      "latitude": 12.9716,
      "longitude": 77.5946,
      "zone": "Eastern Dry Zone",
      "defaultSoil": "Red Loam",
      "strengths": [
        "Highly stable mild climate profile perfect for horticulture",
        "Favourable natural topography preventing waterlogging accumulation"
      ]
    },
    "Dharwad": {
      "district": "Dharwad",
      "latitude": 15.4589,
      "longitude": 75.0078,
      "zone": "Northern Transition Zone",
      "defaultSoil": "Black Cotton Soil",
      "strengths": [
        "Optimal temperature window for cotton lint maturation",
        "Highly stable agricultural soil structure with strong compaction resilience"
      ]
    },
    "Mysore": {
      "district": "Mysore",
      "latitude": 12.2958,
      "longitude": 76.6394,
      "zone": "Southern Transition Zone",
      "defaultSoil": "Clay Loam",
      "strengths": [
        "Balanced rainfed crop transition window",
        "Excellent soil organic decomposition rate due to optimal humidity"
      ]
    },
    "Mangaluru": {
      "district": "Mangaluru",
      "latitude": 12.9141,
      "longitude": 74.8560,
      "zone": "Coastal Zone",
      "defaultSoil": "Lateritic Soil",
      "strengths": [
        "Extremely high rainfall infiltration rate",
        "Acidic-neutral soil balance suitable for plantation cash crops (Cashew, Arecanut)"
      ]
    },
    "Vijayapura": {
      "district": "Vijayapura",
      "latitude": 16.8302,
      "longitude": 75.7100,
      "zone": "Northern Dry Zone",
      "defaultSoil": "Black Cotton Soil",
      "strengths": [
        "Mineral-rich deep clay base ensuring sustained crop nutrition",
        "High heat unit accumulation ideal for dryland cereals (Sorghum, Bajra)"
      ]
    },
    "Shimoga": {
      "district": "Shimoga",
      "latitude": 13.9299,
      "longitude": 75.5681,
      "zone": "Hilly Zone",
      "defaultSoil": "Clay Loam",
      "strengths": [
        "Rich forest-fringe soil organic matter layer",
        "High natural surface moisture abundance"
      ]
    },
    "Hassan": {
      "district": "Hassan",
      "latitude": 13.0070,
      "longitude": 76.1026,
      "zone": "Southern Transition Zone",
      "defaultSoil": "Red Loam",
      "strengths": [
        "Cooler climatic temperatures suitable for coffee and spice intercropping",
        "Good soil aeration profile preventing root rot diseases"
      ]
    },
    "Davanagere": {
      "district": "Davanagere",
      "latitude": 14.4644,
      "longitude": 75.9218,
      "zone": "Central Dry Zone",
      "defaultSoil": "Red Loam",
      "strengths": [
        "Excellent sunlight exposure duration for C4 crops (Maize)",
        "Balanced sand-clay composition offering good tillage structure"
      ]
    },
    "Kalaburagi": {
      "district": "Kalaburagi",
      "latitude": 17.3297,
      "longitude": 76.8343,
      "zone": "Northern Dry Zone",
      "defaultSoil": "Black Cotton Soil",
      "strengths": [
        "Calcium-rich deep black soils",
        "Ideal thermal stress window for pulse crop node development (Pigeonpea)"
      ]
    }
  }
};

// Global State
let selectedDistrict = "Belagavi";
let selectedPreviousCrop = "Rice";
let activeLabValues = null;
let currentReportHistory = [];
let detectedLatitude = null;
let detectedLongitude = null;

// User Identity helper
function getOrGenerateUserId() {
  let userId = localStorage.getItem('agripulse_user_id');
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    localStorage.setItem('agripulse_user_id', userId);
  }
  return userId;
}

// ==========================================================================
// INITIALIZATION & TAB SWITCHER
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Ensure User ID is generated
  getOrGenerateUserId();

  setupFileUploadZone();
  setupPreviousCropDropdownEvents();
  
  // Initialize Farm Profile
  initFarmProfile();
  
  // Load and cache history from localStorage
  currentReportHistory = JSON.parse(localStorage.getItem('agripulse_soil_history') || '[]');
  
  // Sync history with server if available
  syncHistoryWithServer();

  // Initialize and tick the mobile status bar time
  updateStatusBarTime();
  setInterval(updateStatusBarTime, 60000);
});

function updateStatusBarTime() {
  const timeEl = document.getElementById("status-time");
  if (timeEl) {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    timeEl.innerText = `${hours}:${minutes} ${ampm}`;
  }
}

function switchTab(tab) {
  const btnAnalyze = document.getElementById("tab-analyze");
  const btnHistory = document.getElementById("tab-history");
  const scrInput = document.getElementById("input-screen");
  const scrHistory = document.getElementById("history-screen");
  const scrOutput = document.getElementById("output-screen");

  if (tab === 'analyze') {
    btnAnalyze.classList.add("active");
    btnHistory.classList.remove("active");
    scrInput.classList.add("active");
    scrHistory.classList.remove("active");
    scrOutput.classList.remove("active");
  } else {
    btnAnalyze.classList.remove("active");
    btnHistory.classList.add("active");
    scrInput.classList.remove("active");
    scrHistory.classList.add("active");
    scrOutput.classList.remove("active");
    renderHistoryTable();
  }
}

// ==========================================================================
// LOCATION AUTO-DETECTION & EDITING
// ==========================================================================
// ==========================================================================
// FARM LOCATION AUTO-COMPLETE & GEOLOCATION
// ==========================================================================
let farmProfile = {
  location_name: "Belagavi, Karnataka",
  latitude: 15.8497,
  longitude: 74.4977,
  village: "-",
  taluk: "-",
  district: "Belagavi",
  state: "Karnataka"
};

function initFarmProfile() {
  const stored = localStorage.getItem('agripulse_farm_profile');
  if (stored) {
    try {
      farmProfile = JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing farm profile", e);
    }
  }
  
  if (!farmProfile || !farmProfile.location_name) {
    farmProfile = {
      location_name: "Belagavi, Karnataka",
      latitude: 15.8497,
      longitude: 74.4977,
      village: "-",
      taluk: "-",
      district: "Belagavi",
      state: "Karnataka"
    };
  }

  // Populate search input
  document.getElementById("farm-location-search").value = farmProfile.location_name;
  
  // Update metadata displays
  updateLocationMetadataUI();
  
  // Setup autocomplete events
  setupLocationAutocomplete();
}

function getClientSideLocationResolution(stateName, districtName, locationText) {
  const state = (stateName || "").toLowerCase();
  const district = (districtName || "").toLowerCase();
  const loc = (locationText || "").toLowerCase();

  // Check if it matches any hardcoded district mapping first (case-insensitive)
  const matchedKey = Object.keys(FALLBACK_RULES.districtSoilMapping).find(
    d => d.toLowerCase() === district || d.toLowerCase() === loc || loc.includes(d.toLowerCase())
  );
  if (matchedKey) {
    return FALLBACK_RULES.districtSoilMapping[matchedKey];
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

function updateLocationMetadataUI() {
  const targetDistrict = farmProfile.district || "";
  const locationRes = getClientSideLocationResolution(farmProfile.state, targetDistrict, farmProfile.location_name);
  
  document.getElementById("detected-soil-zone").innerText = locationRes.zone;
  document.getElementById("detected-village").innerText = farmProfile.village || "-";
  document.getElementById("detected-taluk").innerText = farmProfile.taluk || "-";
  document.getElementById("detected-district").innerText = farmProfile.district || "-";
  document.getElementById("detected-state").innerText = farmProfile.state || "-";
  
  const latDisplay = farmProfile.latitude ? farmProfile.latitude.toFixed(4) : "-";
  const lonDisplay = farmProfile.longitude ? farmProfile.longitude.toFixed(4) : "-";
  document.getElementById("detected-coords").innerText = `${latDisplay}, ${lonDisplay}`;

  detectedLatitude = farmProfile.latitude;
  detectedLongitude = farmProfile.longitude;
  selectedDistrict = farmProfile.district || "Belagavi";

  // Auto-select typical soil type based on dynamic resolution
  let idPart = locationRes.defaultSoil.toLowerCase().replace(/ soil/g, '').replace(/ /g, '-');
  const radioEl = document.getElementById(`soil-${idPart}`);
  if (radioEl) {
    radioEl.checked = true;
  }
}

function setupLocationAutocomplete() {
  const searchInput = document.getElementById("farm-location-search");
  const suggestionsBox = document.getElementById("location-suggestions");
  let debounceTimeout = null;

  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimeout);
    const query = searchInput.value.trim();
    if (query.length < 2) {
      suggestionsBox.classList.add("hidden");
      return;
    }

    debounceTimeout = setTimeout(() => {
      fetchLocationSuggestions(query);
    }, 300);
  });

  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.classList.add("hidden");
    }
  });

  searchInput.addEventListener("focus", () => {
    const query = searchInput.value.trim();
    if (query.length >= 2 && suggestionsBox.children.length > 0) {
      suggestionsBox.classList.remove("hidden");
    }
  });
}

async function fetchLocationSuggestions(query) {
  const suggestionsBox = document.getElementById("location-suggestions");
  
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=in&limit=5&addressdetails=1&accept-language=en`, {
      headers: { 'User-Agent': 'AgriPulse-360-Soil-Health-App' }
    });
    
    if (response.ok) {
      const data = await response.json();
      renderLocationSuggestions(data);
    }
  } catch (err) {
    console.error("Error fetching autocomplete suggestions:", err);
  }
}

function renderLocationSuggestions(items) {
  const suggestionsBox = document.getElementById("location-suggestions");
  suggestionsBox.innerHTML = "";
  
  if (!items || items.length === 0) {
    suggestionsBox.classList.add("hidden");
    return;
  }

  items.forEach(item => {
    const addr = item.address || {};
    const villageOrCity = addr.village || addr.suburb || addr.town || addr.city || addr.hamlet || addr.municipality || addr.neighbourhood || "";
    const rawDistrict = addr.state_district || addr.district || addr.county || "";
    const district = rawDistrict.replace(/\s*(district)\b/gi, "").trim();
    const state = addr.state || "";
    
    if (!district && !state) return;
    
    const parts = [villageOrCity, district, state].filter(Boolean);
    const suggestionText = parts.join(", ");
    
    const div = document.createElement("div");
    div.className = "suggestion-item";
    div.innerHTML = `<svg class="icon-svg" style="width: 14px; height: 14px; stroke: var(--color-primary);" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> <span>${suggestionText}</span>`;
    div.onclick = () => {
      selectLocationItem(item, suggestionText);
    };
    suggestionsBox.appendChild(div);
  });

  if (suggestionsBox.children.length > 0) {
    suggestionsBox.classList.remove("hidden");
  } else {
    suggestionsBox.classList.add("hidden");
  }
}

function selectLocationItem(item, suggestionText) {
  const addr = item.address || {};
  
  const villageOrCity = addr.village || addr.suburb || addr.town || addr.city || addr.hamlet || addr.municipality || addr.neighbourhood || "";
  const rawTaluk = addr.county || addr.subdistrict || "";
  const taluk = rawTaluk.replace(/\s*(taluku|taluk|tehsil|taluka|subdistrict)\b/gi, "").trim();
  const rawDistrict = addr.state_district || addr.district || addr.county || "";
  const district = rawDistrict.replace(/\s*(district)\b/gi, "").trim();
  const state = addr.state || "";
  
  farmProfile = {
    location_name: suggestionText,
    latitude: parseFloat(item.lat),
    longitude: parseFloat(item.lon),
    village: villageOrCity || "-",
    taluk: taluk || "-",
    district: district || "-",
    state: state || "-"
  };

  localStorage.setItem('agripulse_farm_profile', JSON.stringify(farmProfile));
  
  document.getElementById("farm-location-search").value = suggestionText;
  document.getElementById("location-suggestions").classList.add("hidden");
  
  updateLocationMetadataUI();
}

async function handleUseCurrentLocation() {
  const searchInput = document.getElementById("farm-location-search");
  const useLocBtn = document.getElementById("btn-use-current-location");
  const originalBtnContent = useLocBtn.innerHTML;

  useLocBtn.disabled = true;
  useLocBtn.innerHTML = `<span>⌛</span> Geocoding...`;

  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    resetBtn();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1&accept-language=en`, {
          headers: { 'User-Agent': 'AgriPulse-360-Soil-Health-App' }
        });
        
        if (response.ok) {
          const data = await response.json();
          const addr = data.address || {};
          
          const villageOrCity = addr.village || addr.suburb || addr.town || addr.city || addr.hamlet || addr.municipality || addr.neighbourhood || "";
          const rawTaluk = addr.county || addr.subdistrict || "";
          const taluk = rawTaluk.replace(/\s*(taluku|taluk|tehsil|taluka|subdistrict)\b/gi, "").trim();
          const rawDistrict = addr.state_district || addr.district || addr.county || "";
          const district = rawDistrict.replace(/\s*(district)\b/gi, "").trim();
          const state = addr.state || "";
          
          const parts = [villageOrCity, district, state].filter(Boolean);
          const suggestionText = parts.join(", ") || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
          
          farmProfile = {
            location_name: suggestionText,
            latitude: lat,
            longitude: lon,
            village: villageOrCity || "-",
            taluk: taluk || "-",
            district: district || "-",
            state: state || "-"
          };

          localStorage.setItem('agripulse_farm_profile', JSON.stringify(farmProfile));
          searchInput.value = suggestionText;
          updateLocationMetadataUI();
        } else {
          fallbackUseCurrentLocation(lat, lon);
        }
      } catch (err) {
        fallbackUseCurrentLocation(lat, lon);
      } finally {
        resetBtn();
      }
    },
    (error) => {
      alert("Failed to get current location coordinates. Please enter manually.");
      resetBtn();
    },
    { timeout: 10000 }
  );

  function resetBtn() {
    useLocBtn.disabled = false;
    useLocBtn.innerHTML = originalBtnContent;
  }

  function fallbackUseCurrentLocation(lat, lon) {
    const suggestionText = `Farm (${lat.toFixed(4)}, ${lon.toFixed(4)})`;
    farmProfile = {
      location_name: suggestionText,
      latitude: lat,
      longitude: lon,
      village: "-",
      taluk: "-",
      district: "Belagavi",
      state: "Karnataka"
    };
    localStorage.setItem('agripulse_farm_profile', JSON.stringify(farmProfile));
    searchInput.value = suggestionText;
    updateLocationMetadataUI();
  }
}

// ==========================================================================
// PREVIOUS CROP DROPDOWN
// ==========================================================================
function showCropDropdown() {
  const list = document.getElementById("crop-dropdown-list");
  list.classList.remove("hidden");
}

function filterCrops() {
  const query = document.getElementById("crop-search").value.toLowerCase();
  const listItems = document.querySelectorAll("#crop-dropdown-list li");
  listItems.forEach(item => {
    const text = item.innerText.toLowerCase();
    if (text.includes(query)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
}

function selectCrop(cropName) {
  selectedPreviousCrop = cropName;
  document.getElementById("selected-previous-crop").value = cropName;
  document.getElementById("crop-search").value = cropName;
  const list = document.getElementById("crop-dropdown-list");
  list.classList.add("hidden");
}

function setupPreviousCropDropdownEvents() {
  const searchInput = document.getElementById("crop-search");
  searchInput.addEventListener("focus", showCropDropdown);
  
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".crop-select-container")) {
      document.getElementById("crop-dropdown-list").classList.add("hidden");
    }
  });
}

// ==========================================================================
// TESSERACT.JS OCR SCANNERS
// ==========================================================================
function setupFileUploadZone() {
  const zone = document.getElementById("upload-zone");
  const fileInput = document.getElementById("soil-card-input");

  zone.addEventListener("click", () => fileInput.click());
  
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("dragover");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("dragover");
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      triggerFileUpload(e.dataTransfer.files[0]);
    }
  });
}

function handleFileUpload(event) {
  if (event.target.files.length > 0) {
    triggerFileUpload(event.target.files[0]);
  }
}

function triggerFileUpload(file) {
  const allowed = ['.jpg', '.jpeg', '.png', '.pdf'];
  const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  if (!allowed.includes(ext)) {
    alert("Invalid file format. Upload JPG, JPEG, PNG or PDF.");
    return;
  }

  document.getElementById("upload-status").classList.remove("hidden");
  document.getElementById("uploaded-file-name").innerText = file.name;
  
  const fill = document.querySelector("#upload-status .progress-fill");
  const statusLabel = document.getElementById("extraction-status");
  fill.style.width = "100%";
  statusLabel.innerText = "Soil Health Card uploaded successfully. Detailed lab analysis coming soon.";
  statusLabel.style.animation = "none";
  statusLabel.style.color = "var(--color-success)";
}

function applyExtractedLabValues(values, successMsg) {
  document.getElementById("extraction-status").innerText = successMsg;
  document.getElementById("extraction-status").style.animation = "none";
  
  // Fill form inputs
  document.getElementById("lab-ph").value = values.pH;
  document.getElementById("lab-oc").value = values.OC;
  document.getElementById("lab-n").value = values.N;
  document.getElementById("lab-p").value = values.P;
  document.getElementById("lab-k").value = values.K;

  activeLabValues = values;

  // Toggle manual lab form open
  const labForm = document.getElementById("manual-lab-form");
  labForm.classList.remove("hidden");
  
  const inputs = labForm.querySelectorAll("input");
  inputs.forEach(input => {
    input.style.border = "1px solid var(--color-success)";
    setTimeout(() => {
      input.style.border = "";
    }, 3000);
  });
}

function clearUploadedFile() {
  document.getElementById("soil-card-input").value = "";
  document.getElementById("upload-status").classList.add("hidden");
  document.getElementById("uploaded-file-name").innerText = "";
  activeLabValues = null;
}

// ==========================================================================
// MANUAL LAB OVERRIDES FORM
// ==========================================================================
function toggleLabForm() {
  const form = document.getElementById("manual-lab-form");
  form.classList.toggle("hidden");
  
  if (!form.classList.contains("hidden")) {
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    const inputs = form.querySelectorAll("input");
    inputs.forEach(inp => inp.value = "");
    activeLabValues = null;
  }
}

function validateLabValue(input) {
  const val = parseFloat(input.value);
  if (val < 0) input.value = 0;
  
  if (!activeLabValues) activeLabValues = {};
  const key = input.name.replace("lab", ""); 
  const keyNormalized = key.length === 2 ? key : key.toLowerCase();
  activeLabValues[keyNormalized] = input.value;
}

function scrollAndFocusAccuracy() {
  switchTab('analyze');
  const uploadZone = document.getElementById("upload-zone");
  uploadZone.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
  const flashInterval = setInterval(() => {
    uploadZone.style.borderColor = uploadZone.style.borderColor === 'var(--color-primary)' ? 'var(--color-border)' : 'var(--color-primary)';
  }, 200);

  setTimeout(() => {
    clearInterval(flashInterval);
    uploadZone.style.borderColor = "";
  }, 2000);
}

// ==========================================================================
// REPORT PERSISTENCE (LOCAL STORAGE & SERVER SYNC)
// ==========================================================================
function saveReportToHistory(report, inputs) {
  const historyItem = {
    id: 'report_' + Date.now(),
    timestamp: new Date().toISOString(),
    location: inputs.location,
    soilType: inputs.soilType,
    soil_condition: report.soil_condition,
    confidence: report.confidence,
    report: report,
    inputs: inputs
  };

  // Add to local state
  currentReportHistory.unshift(historyItem);
  localStorage.setItem('agripulse_soil_history', JSON.stringify(currentReportHistory));

  // Sync to server database if server is active
  fetch('/api/history', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'X-User-ID': getOrGenerateUserId()
    },
    body: JSON.stringify(historyItem)
  })
  .then(res => {
    if (!res.ok) console.warn("Failed to sync report history to server.");
  })
  .catch(err => {
    console.log("Logged report locally in browser storage (Offline Mode).");
  });
}

function syncHistoryWithServer() {
  fetch('/api/history', {
    headers: { 'X-User-ID': getOrGenerateUserId() }
  })
  .then(res => {
    if (!res.ok) throw new Error();
    return res.json();
  })
  .then(serverHistory => {
    if (serverHistory && serverHistory.length > 0) {
      // Merge unique reports from server
      const localMap = new Map(currentReportHistory.map(item => [item.id, item]));
      serverHistory.forEach(item => {
        if (!localMap.has(item.id)) {
          currentReportHistory.push(item);
        }
      });
      // Sort history descending by timestamp
      currentReportHistory.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      localStorage.setItem('agripulse_soil_history', JSON.stringify(currentReportHistory));
    }
  })
  .catch(err => {
    console.log("Using cached history from localStorage.");
  });
}

function renderHistoryTable() {
  const container = document.getElementById("history-cards-container");
  container.innerHTML = "";

  if (currentReportHistory.length === 0) {
    container.innerHTML = `
      <div class="empty-state text-center" style="padding: 40px; color: var(--color-text-muted); font-weight: 500;">
        No saved assessment records found. Generate a new analysis to log records!
      </div>
    `;
    return;
  }

  currentReportHistory.forEach(item => {
    const date = new Date(item.timestamp).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    
    let condBadge = "badge-low";
    if (item.soil_condition === "Poor" || item.soil_condition === "Needs Improvement") condBadge = "badge-high";
    else if (item.soil_condition === "Moderate") condBadge = "badge-medium";

    const card = document.createElement("div");
    card.className = "history-card";
    card.onclick = () => loadPastReport(item.id);
    card.innerHTML = `
      <div class="history-card-header">
        <span class="history-card-date">${date}</span>
        <span class="finding-badge ${condBadge}">${item.soil_condition}</span>
      </div>
      <div class="history-card-body">
        <div class="history-card-detail" style="display: flex; align-items: center; gap: 6px;">
          <svg class="icon-svg" style="width: 12px; height: 12px; stroke: var(--color-primary);" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <strong>${item.location}</strong>
        </div>
        <div class="history-card-detail" style="display: flex; align-items: center; gap: 6px;">
          <svg class="icon-svg" style="width: 12px; height: 12px; stroke: var(--color-primary);" viewBox="0 0 24 24"><path d="M12 22V12"></path><path d="M12 12C12 7.58172 8.41828 4 4 4C4 8.41828 7.58172 12 12 12Z"></path><path d="M12 12C12 7.58172 15.5817 4 20 4C20 8.41828 16.4183 12 12 12Z"></path></svg>
          Soil: ${item.soilType}
        </div>
      </div>
      <div class="history-card-footer">
        <span class="history-card-confidence">Confidence: <strong>${item.confidence}%</strong></span>
        <button type="button" class="btn-link" style="padding: 0; font-size: 13px; font-weight: 600; color: var(--color-primary);">View Report →</button>
      </div>
    `;

    container.appendChild(card);
  });
}

function loadPastReport(id) {
  const item = currentReportHistory.find(h => h.id === id);
  if (item) {
    // Render the report
    renderAnalysisOutput(item.report, item.inputs);
    
    // Switch Screen states
    document.getElementById("input-screen").classList.remove("active");
    document.getElementById("history-screen").classList.remove("active");
    document.getElementById("output-screen").classList.add("active");
    
    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
      mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

function filterHistoryLog() {
  const query = document.getElementById("history-search").value.toLowerCase();
  const cards = document.querySelectorAll(".history-card");
  
  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    if (text.includes(query)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

function clearAllHistoryData() {
  if (confirm("Are you sure you want to delete all saved soil assessments?")) {
    currentReportHistory = [];
    localStorage.removeItem('agripulse_soil_history');
    
    // Attempt clear on server
    fetch('/api/history/clear', { 
      method: 'POST',
      headers: { 'X-User-ID': getOrGenerateUserId() }
    })
    .catch(() => {});
    
    renderHistoryTable();
  }
}

// ==========================================================================
// SUBMIT AND FORM EVALUATOR
// ==========================================================================
function handleFormSubmit(event) {
  event.preventDefault();
  
  const submitBtn = document.getElementById("btn-submit");
  const spinner = document.getElementById("submit-spinner");
  
  submitBtn.disabled = true;
  spinner.classList.remove("hidden");

  // Read questionnaire inputs
  const soilType = document.querySelector('input[name="soilType"]:checked').value;
  const drainage = document.querySelector('input[name="drainage"]:checked').value;
  const previousCrop = selectedPreviousCrop;
  const harvestPerformance = document.querySelector('input[name="harvestPerformance"]:checked').value;
  const nutrientReplenishment = document.querySelector('input[name="nutrientReplenishment"]:checked').value;
  const waterAvailability = document.querySelector('input[name="waterAvailability"]:checked').value;
  const cultivationDuration = document.querySelector('input[name="cultivationDuration"]:checked').value;

  // Lab values override
  let labValuesPayload = null;
  const isLabFormOpen = !document.getElementById("manual-lab-form").classList.contains("hidden");
  if (isLabFormOpen) {
    const ph = document.getElementById("lab-ph").value;
    const oc = document.getElementById("lab-oc").value;
    const n = document.getElementById("lab-n").value;
    const p = document.getElementById("lab-p").value;
    const k = document.getElementById("lab-k").value;
    
    if (ph || oc || n || p || k) {
      labValuesPayload = { pH: ph, OC: oc, N: n, P: p, K: k };
    }
  }

  const payload = {
    location: farmProfile.location_name,
    district: farmProfile.district,
    state: farmProfile.state,
    soilType,
    drainage,
    previousCrop,
    harvestPerformance,
    nutrientReplenishment,
    waterAvailability,
    cultivationDuration,
    labValues: labValuesPayload,
    latitude: detectedLatitude,
    longitude: detectedLongitude
  };

  fetch('/api/analyze', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'X-User-ID': getOrGenerateUserId()
    },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) throw new Error("API Server error");
    return res.json();
  })
  .then(data => {
    saveReportToHistory(data, payload);
    renderAnalysisOutput(data, payload);
  })
  .catch(err => {
    console.log("Using client-side rule engine (Offline Mode)");
    const clientResult = runClientSideAnalysisEngine(payload);
    saveReportToHistory(clientResult, payload);
    renderAnalysisOutput(clientResult, payload);
  })
  .finally(() => {
    submitBtn.disabled = false;
    spinner.classList.add("hidden");
  });
}

function renderAnalysisOutput(result, inputs) {
  document.getElementById("input-screen").classList.remove("active");
  document.getElementById("history-screen").classList.remove("active");
  const outputScreen = document.getElementById("output-screen");
  outputScreen.classList.add("active");
  
  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update dates & headers
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const targetDistrict = inputs.district || inputs.location;
  const matchedKey = Object.keys(FALLBACK_RULES.districtSoilMapping).find(
    d => d.toLowerCase() === targetDistrict.toLowerCase() || inputs.location.toLowerCase().includes(d.toLowerCase())
  ) || "Belagavi";
  const locMap = FALLBACK_RULES.districtSoilMapping[matchedKey];
  const zoneStr = locMap ? ` (${locMap.zone})` : "";
  document.getElementById("report-date-loc").innerHTML = `<svg class="icon-svg" style="width: 14px; height: 14px; stroke: var(--color-primary);" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> <span>${inputs.location}${zoneStr}</span> <span style="margin: 0 8px; opacity: 0.5;">|</span> <span>Generated on ${dateStr}</span>`;

  // Update weather pill
  const weatherContainer = document.getElementById("weather-badge-container");
  const weatherText = document.getElementById("weather-text");
  
  if (result.weather) {
    const w = result.weather;
    const temp = w.temperature !== null ? `${w.temperature}°C` : 'N/A';
    const hum = w.humidity !== null ? `${w.humidity}% RH` : 'N/A';
    const rain = w.rain !== null ? `${w.rain} mm/hr` : '0 mm/hr';
    
    let iconSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    if (w.rain && w.rain > 0.1) {
      iconSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><path d="M8 22v-4M12 22v-4M16 22v-4"/></svg>`;
    } else if (w.humidity && w.humidity > 70) {
      iconSvg = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`;
    }
    
    weatherContainer.querySelector(".weather-icon").innerHTML = iconSvg;
    weatherText.innerHTML = `<strong>${temp}</strong>, ${hum}, Rain: <strong>${rain}</strong> <small style="opacity:0.8; font-size:10px; margin-left:4px;">(${w.source})</small>`;
    weatherContainer.classList.remove("hidden");
  } else {
    weatherContainer.classList.add("hidden");
  }

  // Section 1: Hero condition card
  const heroCard = document.getElementById("hero-card");
  const conditionVal = document.getElementById("soil-condition-val");
  
  heroCard.className = "hero-condition-card"; 
  const condClass = result.soil_condition.toLowerCase().replace(/ /g, '_');
  heroCard.classList.add(condClass);
  conditionVal.innerText = result.soil_condition.toUpperCase();

  // Section 2: Assessment Confidence
  document.getElementById("confidence-text").textContent = `${result.confidence}%`;
  const confidenceCircle = document.getElementById("confidence-circle");
  const dashArray = `${result.confidence}, 100`;
  confidenceCircle.setAttribute("stroke-dasharray", dashArray);

  const reliabilityBadge = document.getElementById("reliability-badge");
  if (reliabilityBadge) {
    let reliabilityLabel = "High";
    let reliabilityClass = "reliability-high";
    
    if (result.confidence < 50) {
      reliabilityLabel = "Low";
      reliabilityClass = "reliability-low";
    } else if (result.confidence < 80) {
      reliabilityLabel = "Medium";
      reliabilityClass = "reliability-medium";
    }
    
    reliabilityBadge.innerText = `Reliability: ${reliabilityLabel}`;
    reliabilityBadge.className = `finding-badge ${reliabilityClass}`;
  }

  // Lists check / cross
  const basedOnEl = document.getElementById("confidence-based-on");
  basedOnEl.innerHTML = "";
  result.basedOn.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    basedOnEl.appendChild(li);
  });

  const missingEl = document.getElementById("confidence-missing");
  missingEl.innerHTML = "";
  if (result.missing.length === 0) {
    const li = document.createElement("li");
    li.innerText = "None (Full lab data provided)";
    li.className = "text-success";
    missingEl.appendChild(li);
  } else {
    result.missing.forEach(item => {
      const li = document.createElement("li");
      li.innerText = item;
      missingEl.appendChild(li);
    });
  }

  // Section 3: Estimated Findings
  updateFindingBadge("depletion", result.findings.nutrient_depletion_risk);
  updateFindingBadge("stress", result.findings.moisture_stress_risk);
  updateFindingBadge("waterlog", result.findings.waterlogging_risk);

  // Section 4: Why We Reached This Conclusion (Structured Reasoning)
  const reasoningContainer = document.getElementById("structured-reasoning-container");
  reasoningContainer.innerHTML = "";
  
  if (result.structured_reasoning) {
    result.structured_reasoning.forEach(block => {
      const card = document.createElement("div");
      card.className = "reasoning-card";
      
      let badgeClass = "badge-low";
      if (block.level === "High") badgeClass = "badge-high";
      else if (block.level === "Medium") badgeClass = "badge-medium";
      
      let factorsHtml = "";
      if (block.factors && block.factors.length > 0) {
        factorsHtml = block.factors.map(f => `<li>${f}</li>`).join("");
      } else {
        factorsHtml = "<li>No significant risk factors detected.</li>";
      }
      
      card.innerHTML = `
        <div class="reasoning-card-header">
          <span class="reasoning-card-title">${block.finding}</span>
          <span class="finding-badge ${badgeClass}">${block.level}</span>
        </div>
        <ul class="reasoning-card-list">
          ${factorsHtml}
        </ul>
      `;
      reasoningContainer.appendChild(card);
    });
  } else {
    const card = document.createElement("div");
    card.className = "reasoning-card";
    card.innerHTML = `
      <div class="reasoning-card-header">
        <span class="reasoning-card-title">Assessment Summary</span>
      </div>
      <ul class="reasoning-card-list">
        ${result.reasoning.map(text => `<li>${text}</li>`).join("")}
      </ul>
    `;
    reasoningContainer.appendChild(card);
  }

  // Section 5: Soil Strengths
  const strengthsEl = document.getElementById("strengths-list");
  strengthsEl.innerHTML = "";
  result.strengths.forEach(str => {
    const li = document.createElement("li");
    li.innerText = str;
    strengthsEl.appendChild(li);
  });

  // Section 6: Recommended Actions
  const recsEl = document.getElementById("recommendations-list");
  recsEl.innerHTML = "";
  result.recommendations.forEach(recStr => {
    const priorityIndex = recStr.indexOf(":");
    const dashIndex = recStr.indexOf(" - ");
    
    if (priorityIndex !== -1 && dashIndex !== -1) {
      const priorityLabel = recStr.substring(0, priorityIndex).trim();
      const actionName = recStr.substring(priorityIndex + 1, dashIndex).trim();
      const descText = recStr.substring(dashIndex + 3).trim();

      const item = document.createElement("div");
      item.className = "rec-item";
      item.innerHTML = `
        <div class="rec-badge">${priorityLabel}</div>
        <div class="rec-content">
          <span class="rec-title">${actionName}</span>
          <span class="rec-desc">${descText}</span>
        </div>
      `;
      recsEl.appendChild(item);
    } else {
      const item = document.createElement("div");
      item.className = "rec-item";
      item.innerHTML = `<span class="rec-title">${recStr}</span>`;
      recsEl.appendChild(item);
    }
  });

  // Section 7: Suitable Crops
  const cropsEl = document.getElementById("suitable-crops-grid");
  cropsEl.innerHTML = "";
  result.suitable_crops.forEach(suitCrop => {
    const pct = suitCrop.suitability;
    let colorClass = "high-suit";
    if (pct < 50) colorClass = "low-suit";
    else if (pct < 75) colorClass = "med-suit";

    const cropCard = document.createElement("div");
    cropCard.className = "crop-card";
    cropCard.innerHTML = `
      <div class="crop-card-head">
        <span class="crop-name">${suitCrop.crop}</span>
        <span class="crop-percentage-badge ${colorClass}">${pct}%</span>
      </div>
      <div class="crop-card-reason">${suitCrop.reason}</div>
    `;
    cropsEl.appendChild(cropCard);
  });

  // Section 8: Improve accuracy prompt visibility
  const accuracyCta = document.getElementById("improve-accuracy-cta");
  if (inputs.labValues) {
    accuracyCta.classList.add("hidden");
  } else {
    accuracyCta.classList.remove("hidden");
  }
}

function updateFindingBadge(riskType, score) {
  const badge = document.getElementById(`badge-${riskType}`);
  badge.innerText = score;
  badge.className = "finding-badge";
  if (score === "High") badge.classList.add("badge-high");
  else if (score === "Medium") badge.classList.add("badge-medium");
  else badge.classList.add("badge-low");
}

function goBackToInputs() {
  document.getElementById("output-screen").classList.remove("active");
  document.getElementById("history-screen").classList.remove("active");
  document.getElementById("input-screen").classList.add("active");
  
  const mainContent = document.querySelector(".main-content");
  if (mainContent) {
    mainContent.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ==========================================================================
// OFFLINE ENGINE LOGIC MATRICES
// ==========================================================================
function runClientSideAnalysisEngine(input) {
  const {
    location = "Belagavi",
    soilType = "Black Cotton Soil",
    drainage = "Some puddles remain",
    previousCrop = "Rice",
    harvestPerformance = "Average",
    nutrientReplenishment = "Both",
    waterAvailability = "Limited Water",
    cultivationDuration = "2 Seasons",
    labValues = null
  } = input;

  // 1. Resolve Location Coordinates
  const targetDistrict = input.district || location;
  const locationRes = getClientSideLocationResolution(input.state, targetDistrict, location);
  const detectedDistrict = locationRes.district;
  const detectedSoilZone = locationRes.zone;

  // 2. Fetch/Simulate Climatology Weather
  const month = new Date().getMonth(); // 0 = Jan, 5 = Jun, 11 = Dec
  let weather = null;
  if (month >= 5 && month <= 8) {
    weather = {
      temperature: 26.5,
      humidity: 82,
      rain: 3.5, // mm/hour average forecast
      source: `Historical Monsoon Climatology Lookup (${detectedDistrict})`
    };
  } else if (month >= 9 || month <= 0) {
    weather = {
      temperature: 21.0,
      humidity: 58,
      rain: 0.0,
      source: `Historical Winter Climatology Lookup (${detectedDistrict})`
    };
  } else {
    weather = {
      temperature: 33.5,
      humidity: 42,
      rain: 0.0,
      source: `Historical Dry-Season Climatology Lookup (${detectedDistrict})`
    };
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
  const cropImpact = FALLBACK_RULES.cropNutrientExtraction[previousCrop];
  if (cropImpact) {
    depletionPoints += cropImpact.score_impact;
    if (cropImpact.score_impact > 0) {
      depletionReasons.push(`Previous crop ${previousCrop} has a ${cropImpact.extraction_level.toLowerCase()} nutrient extraction profile (+${cropImpact.score_impact} points).`);
    } else {
      depletionReasons.push(`Previous crop ${previousCrop} is nitrogen-fixing leguminous pulses, replenishing soil nitrogen (-1 point).`);
    }
  }

  // Harvest Performance Impact
  const harvestImpact = FALLBACK_RULES.harvestPerformanceRules[harvestPerformance];
  if (harvestImpact) {
    depletionPoints += harvestImpact.depletion_impact;
    depletionReasons.push(`Last harvest was ${harvestPerformance} (+${harvestImpact.depletion_impact} points). ${harvestImpact.description}`);
  }

  // Nutrient Replenishment Impact
  const replenishmentImpact = FALLBACK_RULES.fertilizerRecoveryRules[nutrientReplenishment];
  if (replenishmentImpact) {
    depletionPoints += replenishmentImpact.depletion_impact;
    depletionReasons.push(`Soil replenishment history: ${nutrientReplenishment} was applied (+${replenishmentImpact.depletion_impact} points). ${replenishmentImpact.description}`);
  }

  // Continuous Monoculture Seasons Impact
  const durationImpact = FALLBACK_RULES.cultivationDurationRules[cultivationDuration];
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
  const soilData = FALLBACK_RULES.soilCharacteristics[soilType];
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
  const waterImpact = FALLBACK_RULES.waterAvailabilityRules[waterAvailability];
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
  const basedOnList = ["Location Coordinates", "Weather Climatology Lookup"];
  const missingList = ["Live Weather Data (Historical Fallback Applied)"];
  confidence -= 10; // weather fallback penalty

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
  if (FALLBACK_RULES.soilCharacteristics[soilType]) {
    strengths.push(...FALLBACK_RULES.soilCharacteristics[soilType].base_strengths);
  }
  if (drainage === "Water disappears completely") {
    strengths.push("Rapid drainage reduces standing waterlogged soil root rot.");
  } else if (drainage === "Water remains for 2+ days") {
    strengths.push("Excellent standing water capacity suitable for wetland rice crops.");
  }
  strengths.push(...locationRes.strengths);

  const finalStrengths = strengths.slice(0, 4);

  // 11. Recommended Actions
  const recommendations = [];
  const recRules = FALLBACK_RULES.recommendationRules;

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
  const cropsList = FALLBACK_RULES.cropSuitabilityRules.base_crop_list;

  const prevCropData = FALLBACK_RULES.cropNutrientExtraction[previousCrop];
  const isPrevNitrogenFixing = prevCropData ? prevCropData.is_nitrogen_fixing : false;

  cropsList.forEach(crop => {
    let baseSuit = 75; // Starting base suitability

    const soilMult = FALLBACK_RULES.cropSuitabilityRules.soil_compatibility[soilType]?.[crop] ?? 1.0;
    const drainMult = FALLBACK_RULES.cropSuitabilityRules.drainage_compatibility[drainage]?.[crop] ?? 1.0;
    const waterMult = FALLBACK_RULES.cropSuitabilityRules.water_compatibility[waterAvailability]?.[crop] ?? 1.0;

    let suit = baseSuit * soilMult * drainMult * waterMult;
    let reason = "Matches soil characteristics and water profiles.";

    const currentCropData = FALLBACK_RULES.cropNutrientExtraction[crop];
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
