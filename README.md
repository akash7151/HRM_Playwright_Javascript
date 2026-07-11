# OrangeHRM Enterprise Automation Framework

Enterprise-grade test automation framework for [OrangeHRM](https://opensource-demo.orangehrmlive.com/) built with **Playwright**, **JavaScript**, and the **Page Object Model**.

## Tech Stack

| Category | Tools |
|----------|-------|
| Automation | Playwright, JavaScript, Node.js |
| Design Pattern | Page Object Model (POM) |
| API Testing | Playwright APIRequestContext |
| Test Data | Faker, JSON |
| Config | dotenv (multi-environment) |
| Reporting | HTML Report, Allure Report |
| CI/CD | GitHub Actions, Jenkins, Docker |
| Code Quality | ESLint, Prettier, Husky |

## Project Structure

```
├── src/
│   ├── pages/          # Page Object Model (UI)
│   ├── api/            # API service classes
│   ├── fixtures/       # Custom Playwright fixtures
│   ├── helpers/        # Auth manager, API client, data factory
│   ├── utils/          # Screenshot, date, retry, file I/O
│   ├── config/         # Environment configuration
│   ├── constants/      # Routes, messages, timeouts
│   ├── enums/          # Environment, roles, test types
│   ├── locators/       # Centralized locators
│   └── types/          # Shared data shapes
├── tests/
│   ├── smoke/          # Critical path (@smoke)
│   ├── sanity/         # Core feature checks (@sanity)
│   ├── regression/     # Full negative/positive (@regression)
│   ├── ui/             # Module-wise UI tests
│   ├── api/            # API test suites
│   └── e2e/            # End-to-end workflows
├── test-data/          # JSON test data files
├── reports/            # HTML & Allure reports
├── Jenkinsfile         # Jenkins pipeline
└── docker-compose.yml  # Containerized execution
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
npx playwright install
```

### Environment Configuration

Copy and customize environment files:

| File | Environment |
|------|-------------|
| `.env.dev` | Development |
| `.env.qa` | QA (default) |
| `.env.uat` | UAT |
| `.env.staging` | Staging |
| `.env.production` | Production |

Set the active environment:

```bash
# Windows
set ENV=qa

# macOS/Linux
export ENV=qa
```

### Run Tests

```bash
# All tests
npm test

# By suite
npm run test:smoke
npm run test:sanity
npm run test:regression
npm run test:api

# By browser
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:edge

# Headed mode
npm run test:headed

# Environment-specific
npm run test:qa
npm run test:dev
```

### Test Data (JSON)

All test data is stored in `test-data/` as JSON files:

| File | Purpose |
|------|---------|
| `login-data.json` | Valid/invalid login scenarios |
| `employees.json` | Employee CRUD and search data |
| `users.json` | Admin user management data |
| `leave.json` | Leave request test data |

**Usage in tests:**

```javascript
const { getTestData, getTestDataByKey } = require('../../src/utils/test-data.util');

const loginData = getTestData('login-data.json');
const searchUsers = getTestDataByKey('users.json', 'searchUsers');
```

Runtime dynamic data (unique usernames, emails) is still generated via `TestDataFactory` + Faker.

### Reports

```bash
# HTML report
npm run report

# Allure report
npm run allure:generate
npm run allure:open

# Custom HTML + Allure + Email reports
npm run reports:publish

# Run tests and auto-email reports
npm run test:smoke:report
npm run test:regression:report
npm run test:report
```

### Email Report Configuration

Reports are emailed to **akashdake9@gmail.com** and **akashdake16@gmail.com** after test runs.

**Setup (one-time):**

1. Copy the email config template:
   ```bash
   copy .env.report.example .env.report
   ```

2. Add your Gmail SMTP credentials in `.env.report`:
   ```env
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-gmail-app-password
   SMTP_FROM=your-email@gmail.com
   REPORT_RECIPIENTS=akashdake9@gmail.com,akashdake16@gmail.com
   EMAIL_REPORTS_ENABLED=true
   ```

   > For Gmail, create an [App Password](https://myaccount.google.com/apppasswords) (requires 2FA enabled).

3. Send reports manually:
   ```bash
   npm run reports:publish
   ```

**Email attachments include:**
- `custom-summary.html` — branded executive summary
- `playwright-html-report.zip` — full Playwright HTML report
- `allure-report.zip` — Allure report

**GitHub Actions:** Add these repository secrets: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

## Framework Modules

| Module | Coverage |
|--------|----------|
| Login | Positive, negative, security scenarios |
| Dashboard | Widgets, navigation, refresh |
| Admin | User CRUD, search, enable/disable |
| PIM | Employee lifecycle |
| Leave | Apply, approve, reject, cancel |
| Time | Punch in/out, timesheets |
| Recruitment | Candidates, interviews, hire |
| Performance | KPI, reviews, ratings |
| Directory | Search, filters |
| Maintenance | Password confirmation, purge |
| Claim | Submit, approve, reject |
| Buzz | Posts, likes, comments |
| API | Auth, employees, users, leave |

## CI/CD

### GitHub Actions

Runs on push/PR and nightly schedule:
- Lint & format check
- Smoke tests (Chromium)
- Regression (cross-browser matrix)
- API tests
- Docker smoke (scheduled)

### Jenkins

Open **http://localhost:8080** (user: `admin` / password: `admin`).

| Job | Purpose |
|-----|---------|
| [OrangeHRM-Playwright-CI](http://localhost:8080/job/OrangeHRM-Playwright-CI/) | This Playwright + JavaScript framework |
| OrangeHRM-Hybrid-CI | Separate Selenium Java hybrid framework |

**Playwright pipeline features:**
- Parameters: `ENV` (qa/dev/uat/staging), `TEST_SUITE` (smoke/sanity/regression/full), `BROWSER` (chromium/firefox/webkit/edge)
- Nightly schedule: `H 2 * * *`
- Publishes HTML/JUnit artifacts and **auto-emails reports** to `akashdake9@gmail.com` and `akashdake16@gmail.com`

**One-time email setup:**

1. Ensure `.env.report` exists (copy from `.env.report.example`) with a valid Gmail App Password.
2. Optional (recommended): add Jenkins credentials `smtp-user` and `smtp-pass` under **Manage Jenkins → Credentials**.

**Run a build:**
1. Open http://localhost:8080/job/OrangeHRM-Playwright-CI/
2. Click **Build with Parameters**
3. Choose suite/browser → **Build**

Reports are emailed automatically after the **Email Reports** stage.

### Docker

```bash
docker compose build
docker compose run --rm smoke-tests
docker compose run --rm regression-tests
```

## Cross-Browser Support

- Chromium (default)
- Firefox
- WebKit (Safari)
- Microsoft Edge

## Default Credentials (Demo Site)

| Role | Username | Password |
|------|----------|----------|
| Admin | Admin | admin123 |

> Uses the public OrangeHRM demo instance. Do not use production credentials in `.env` files committed to source control.

## API Testing

The public OrangeHRM demo site uses **OAuth2 PKCE** (OrangeHRM 5.4+) and does not expose a simple REST login endpoint. API tests are **skipped by default**.

To enable API tests on your own instance:

```env
API_ENABLED=true
API_BASE_URL=https://your-instance.com/web/index.php/api/v2
OAUTH_CLIENT_ID=your_client_id
OAUTH_CLIENT_SECRET=your_client_secret
OAUTH_REDIRECT_URI=http://localhost/callback
```

Register an OAuth client via **Admin → Configuration → Register OAuth Client**.

## License

ISC
