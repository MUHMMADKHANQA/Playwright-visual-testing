import { Page } from '@playwright/test';
import { config } from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

config();

const visualTestTool = process.env.VISUAL_TEST_TOOL || 'percy';

export async function takeVisualSnapshot(
  page: Page,
  name: string,
  options?: { fullPage?: boolean; clip?: { x: number; y: number; width: number; height: number } }
) {
  if (visualTestTool === 'percy') {
    try {
      const percy = require('@percy/playwright');
      await percy.snapshot(page, name, options);
    } catch (error) {
      console.error('Percy snapshot failed:', error);
      throw new Error('Percy setup issue - check @percy/playwright is installed and PERCY_TOKEN is set');
    }
  } else if (visualTestTool === 'backstop') {
    // create dir if it doesn't exist
    const backstopDir = path.join(process.cwd(), 'backstop_data', 'bitmaps_test');
    if (!fs.existsSync(backstopDir)) {
      fs.mkdirSync(backstopDir, { recursive: true });
    }
    
    // clean up the name for filename
    const sanitizedName = name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const screenshotPath = path.join(backstopDir, `${sanitizedName}.png`);
    
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: options?.fullPage || false,
      clip: options?.clip
    });
    
    console.log(`BackstopJS snapshot: ${screenshotPath}`);
  } else {
    throw new Error(`Invalid tool: ${visualTestTool}. Should be 'percy' or 'backstop'`);
  }
}

export function getVisualTestTool(): string {
  return visualTestTool;
}

