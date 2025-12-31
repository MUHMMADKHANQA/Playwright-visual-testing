import { test as base } from '@playwright/test';
import { config } from 'dotenv';

config();

const visualTestTool = process.env.VISUAL_TEST_TOOL || 'percy';

if (visualTestTool === 'percy' && !process.env.PERCY_TOKEN) {
  console.warn('PERCY_TOKEN not set - Percy tests won\'t work');
}

export const test = base;

