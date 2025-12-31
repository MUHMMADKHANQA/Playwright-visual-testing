# Setup script for Playwright Visual Testing

Write-Host "Setting up Playwright Visual Testing..." -ForegroundColor Green

Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host "Installing Playwright browsers..." -ForegroundColor Yellow
npx playwright install

if (-not (Test-Path .env)) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "Don't forget to add your Percy token if using Percy" -ForegroundColor Cyan
} else {
    Write-Host ".env already exists" -ForegroundColor Green
}

# create backstop directories
New-Item -ItemType Directory -Force -Path "backstop_data\bitmaps_reference" | Out-Null
New-Item -ItemType Directory -Force -Path "backstop_data\bitmaps_test" | Out-Null
New-Item -ItemType Directory -Force -Path "backstop_data\html_report" | Out-Null

Write-Host "Done!" -ForegroundColor Green
Write-Host ""
Write-Host "Next:" -ForegroundColor Cyan
Write-Host "- Update .env with your config"
Write-Host "- For Percy: add PERCY_TOKEN and PERCY_PROJECT"
Write-Host "- For BackstopJS: run 'npm run backstop:reference' first"
Write-Host "- Run tests: 'npm test'"

