#!/bin/bash

# Setup script

echo "Setting up Playwright Visual Testing..."

echo "Installing dependencies..."
npm install

echo "Installing Playwright browsers..."
npx playwright install

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "Don't forget to add your Percy token if using Percy"
else
    echo ".env already exists"
fi

# create backstop directories
mkdir -p backstop_data/bitmaps_reference
mkdir -p backstop_data/bitmaps_test
mkdir -p backstop_data/html_report

echo "Done!"
echo ""
echo "Next:"
echo "- Update .env with your config"
echo "- For Percy: add PERCY_TOKEN and PERCY_PROJECT"
echo "- For BackstopJS: run 'npm run backstop:reference' first"
echo "- Run tests: 'npm test'"

