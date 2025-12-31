# Playwright Visual Testing with Percy and BackstopJS

A Playwright setup for visual regression testing that supports both Percy and BackstopJS. Switch between tools using environment variables - useful for comparing both approaches or using different tools for different projects.

## Features

- Playwright test framework
- Percy integration (cloud-based)
- BackstopJS integration (local)
- Easy switching via .env config
- Tests for automationexercise.com

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

### Quick Setup

**Windows:**
```powershell
.\scripts\setup.ps1
```

**Linux/Mac:**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### Manual Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

3. Copy the example environment file:

```bash
cp .env.example .env
```

4. Configure your `.env` file:

```env
VISUAL_TEST_TOOL=percy  # or 'backstop'
PERCY_TOKEN=your_percy_token_here
PERCY_PROJECT=your_percy_project_name
```

## Configuration

### Switching Between Tools

Set the `VISUAL_TEST_TOOL` environment variable in your `.env` file:
- `percy` - Use Percy for visual testing
- `backstop` - Use BackstopJS for visual testing

### Percy Setup

1. Sign up at [Percy.io](https://percy.io)
2. Create a new project
3. Get your Percy token from the project settings
4. Add the token to your `.env` file:

```env
VISUAL_TEST_TOOL=percy
PERCY_TOKEN=your_percy_token_here
PERCY_PROJECT=your_percy_project_name
```

**Note:** The `test:percy` script uses `percy exec --` wrapper which is needed for Percy to work properly.

### BackstopJS Setup

BackstopJS doesn't require API keys. Just set:

```env
VISUAL_TEST_TOOL=backstop
```

## Running Tests

### Run all tests with current tool (from .env):

```bash
npm test
```

### Run tests with Percy:

```bash
npm run test:percy
```

### Run tests with BackstopJS:

```bash
npm run test:backstop
```

### Run tests in UI mode:

```bash
npm run test:ui
```

### Run tests in headed mode:

```bash
npm run test:headed
```

### BackstopJS specific commands:

```bash
# Generate reference images
npm run backstop:reference

# Run visual tests
npm run backstop:test

# Approve changes
npm run backstop:approve
```

## Test Files

Tests are in the `tests/` folder:
- `homepage.spec.ts` - Homepage tests
- `products.spec.ts` - Products page tests
- `cart.spec.ts` - Cart tests
- `login.spec.ts` - Login page tests

## Using the Visual Testing Utility

There's a helper function in `utils/visual-testing.ts` that handles both tools:

```typescript
import { takeVisualSnapshot } from '../utils/visual-testing';

await takeVisualSnapshot(page, 'My Snapshot', { fullPage: true });
```

## Project Structure

```
.
├── tests/              # test files
├── utils/              # helper functions
├── backstop_data/      # backstop output (gitignored)
├── playwright.config.ts
├── backstop.json
├── .env.example
└── package.json
```

## CI/CD

**Percy:**
```yaml
- name: Run Percy tests
  run: npm run test:percy
  env:
    PERCY_TOKEN: ${{ secrets.PERCY_TOKEN }}
```

**BackstopJS:**
```yaml
- name: Run BackstopJS tests
  run: npm run test:backstop
```

## Troubleshooting

**Percy:**
- Make sure `PERCY_TOKEN` is set in your .env
- Check your project name matches
- Need internet connection for Percy

**BackstopJS:**
- Run `npm run backstop:reference` first to create baseline images
- Make sure `backstop_data/` folder is writable
- Playwright browsers need to be installed (`npx playwright install`)

## License

MIT

