# AgriPulse-360 Soil Health Database JSON Validator

$JSON_FILES = @(
  "database/soil_health/soil_characteristics.json",
  "database/soil_health/crop_nutrient_extraction.json",
  "database/soil_health/fertilizer_recovery_rules.json",
  "database/soil_health/harvest_performance_rules.json",
  "database/soil_health/cultivation_duration_rules.json",
  "database/soil_health/water_availability_rules.json",
  "database/soil_health/crop_suitability_rules.json",
  "database/soil_health/recommendation_rules.json"
)

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "AGRIPULSE-360: STARTING DATABASE VERIFICATION" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

$failures = 0

foreach ($file in $JSON_FILES) {
  $fullPath = Join-Path (Get-Location) $file
  
  if (Test-Path $fullPath) {
    try {
      $content = Get-Content -Raw -Path $fullPath
      $parsed = ConvertFrom-Json $content -ErrorAction Stop
      Write-Host "[SUCCESS] Validated $file" -ForegroundColor Green
    } catch {
      Write-Host "[FAILED] Parsing error in $file" -ForegroundColor Red
      Write-Host $_.Exception.Message -ForegroundColor Yellow
      $failures++
    }
  } else {
    Write-Host "[MISSING] File not found: $file" -ForegroundColor Red
    $failures++
  }
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
if ($failures -eq 0) {
  Write-Host "VERIFICATION RESULTS: ALL JSON DATABASE FILES ARE VALID!" -ForegroundColor Green
} else {
  Write-Host "VERIFICATION RESULTS: $failures FAILING FILES DETECTED." -ForegroundColor Red
}
Write-Host "=============================================" -ForegroundColor Cyan
