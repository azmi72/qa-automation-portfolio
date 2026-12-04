# QA Automation Portfolio

[![Tests](https://github.com/azmi72/qa-automation-portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/azmi72/qa-automation-portfolio/actions/workflows/tests.yml)

Test automation for two demo systems. The **API tests** for `restful-booker` are built twice: in Python with **pytest** and **behave** (BDD), and in **Playwright with TypeScript**. The **UI tests** for `Restful-Booker Platform` are built with Playwright in the same TypeScript framework, and they set up their test data through the platform API. All suites run in GitHub Actions CI.

**📑 Contents**

- [🎯 Systems under test](#-systems-under-test)
- [🐍 python-bdd](#-python-bdd)
- [🎭 playwright-ts](#-playwright-ts)
- [🔁 python-bdd vs playwright-ts](#-python-bdd-vs-playwright-ts)
- [🤖 CI](#-ci)
- [🔍 Findings](#-findings)

---

## 🎯 Systems under test

| System | URL | Tested by | UI |
| --- | --- | --- | --- |
| `restful-booker` | https://restful-booker.herokuapp.com ([API docs](https://restful-booker.herokuapp.com/apidoc/index.html)) | `python-bdd`, and the `api` project in `playwright-ts` | No, API only |
| `Restful-Booker Platform` | https://automationintesting.online | The `ui-setup` and `ui` projects in `playwright-ts` | Yes, the Shady Meadows B&B website, with its own API under `/api` |

The two systems run on **different servers**, with different endpoints and admin credentials. Both are **public demo sites** that anyone can change, so the tests create unique data, delete it after each test, and never assert the total amount of data on the site.

---

## 🐍 python-bdd

I use **pytest** for integration tests and **behave** (BDD) for smoke, positive and negative scenarios.

### 🧰 Tech Stack

- Python 3.14
- requests
- pytest
- behave

### 📁 Project Structure

| Path | Description |
| --- | --- |
| **`features/`** | **Main folder for BDD** |
| `features/steps/` | Subfolder for step definitions |
| `features/steps/booking_steps.py` | Step definitions |
| `features/booking.feature` | behave scenarios |
| `features/environment.py` | Hooks for token setup and cleanup |
| **`tests/`** | **Main folder for pytest** |
| `tests/conftest.py` | pytest fixtures |
| `tests/test_booking.py` | pytest test cases |
| **`utils/`** | **Main folder for shared helpers** |
| `utils/api_client.py` | Functions that call the API |
| `utils/booking_data.py` | Factory functions for booking payloads |
| `pytest.ini` | pytest configuration: pythonpath, testpaths |
| `requirements.txt` | Pinned dependencies |

### 🚀 Setup

1. **Clone this repository and go to the `python-bdd` folder**
   ```bash
   git clone https://github.com/azmi72/qa-automation-portfolio.git
   cd qa-automation-portfolio/python-bdd
   ```
2. **Create and activate a Python virtual environment**
   ```bash
   python3.14 -m venv .venv
   source .venv/bin/activate
   ```
3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

> 💡 All commands below are run from the `python-bdd` folder with the virtual environment activated.

### 🧪 How to Run

| Command | Description |
| --- | --- |
| `pytest -v` | Run all integration tests |
| `behave` | Run all behave scenarios |
| `behave -t @smoke` | Run only smoke scenarios |
| `behave -t @positive` | Run only positive scenarios |
| `behave -t @negative` | Run only negative scenarios |
| `behave -D base_url=<url>` | Run behave against a different base URL |

---

## 🎭 playwright-ts

I use **Playwright Test** with **TypeScript** for two layers in one framework: **API tests** for `restful-booker` and **UI tests** for `Restful-Booker Platform`, covering smoke, positive, and negative cases. The UI tests create rooms and messages **through the platform API**, then use the browser only to check what the user sees. `npm run typecheck` **catches type errors** in payloads, responses, and function parameters that the test run itself would miss.

### 🧰 Tech Stack

- Node.js 26 LTS
- TypeScript 7
- Playwright Test 1.65 (`@playwright/test`)
- Chromium (installed by Playwright, used by the UI tests)

### 📁 Project Structure

| Path | Description |
| --- | --- |
| **`src/`** | **Main folder for the framework code** |
| `src/config.ts` | Base URLs, credentials, and the path of the saved admin session |
| **`src/clients/`** | **Classes and methods that call the APIs** |
| `src/clients/booking-client.ts` | Calls the `restful-booker` API |
| `src/clients/platform-api-client.ts` | Calls the platform API: login, rooms, and messages |
| **`src/data/`** | **Factory functions for test data** |
| `src/data/booking-data.ts` | Booking payloads |
| `src/data/message-data.ts` | Contact messages with a unique subject |
| `src/data/room-data.ts` | Room payloads with a unique name |
| **`src/fixtures/`** | **Custom fixtures** |
| `src/fixtures/fixtures.ts` | Fixtures for the API tests: client, token, payload, and booking setup and cleanup |
| `src/fixtures/ui-fixtures.ts` | Fixtures for the UI tests: page objects, the platform API client and token, and room and message setup and cleanup |
| **`src/pages/`** | **Page objects, one class per page** |
| `src/pages/home-page.ts` | Home page and contact form |
| `src/pages/admin-login-page.ts` | Admin login form |
| `src/pages/admin-messages-page.ts` | Admin messages list and message details |
| `src/pages/admin-rooms-page.ts` | Admin rooms list |
| **`src/types/`** | **TypeScript types** |
| `src/types/booking.types.ts` | Booking payloads, responses, and credentials |
| `src/types/platform.types.ts` | Platform rooms and messages |
| **`src/utils/`** | **General helpers** |
| `src/utils/auth.ts` | Builds the auth header, used by both API clients |
| **`tests/`** | **Main folder for Playwright tests** |
| `tests/api/booking.spec.ts` | `restful-booker` API test cases |
| `tests/ui/auth.setup.ts` | Logs in as admin once and saves the session for the admin tests |
| `tests/ui/home.spec.ts` | Home page title, main heading, and Our Rooms section |
| `tests/ui/contact.spec.ts` | Contact form: one positive case and data-driven negative cases |
| `tests/ui/admin-login.spec.ts` | Admin login with valid credentials and with a wrong password |
| `tests/ui/admin-messages.spec.ts` | A message sent from the home page appears on the admin messages page |
| `tests/ui/rooms.spec.ts` | A room created through the API appears on the admin rooms page |
| `tests/ui/platform-api.spec.ts` | Platform API status codes for messages, login (finding P4), and rooms |
| `playwright/.auth/` | Saved admin session, created by `auth.setup.ts`. Ignored by Git, because it contains a login token |
| `playwright.config.ts` | Playwright configuration: projects (`api`, `ui-setup`, `ui`), trace on the first retry, screenshot on failure, reporters, forbidOnly, retries |
| `package.json` | Dependencies and npm scripts |
| `package-lock.json` | Locked dependency versions |
| `tsconfig.json` | TypeScript compiler settings |

### 🚀 Setup

1. **Clone this repository and go to the `playwright-ts` folder**
   ```bash
   git clone https://github.com/azmi72/qa-automation-portfolio.git
   cd qa-automation-portfolio/playwright-ts
   ```
2. **Install dependencies**
   ```bash
   npm ci
   ```
3. **Install the Chromium browser for the UI tests**
   ```bash
   npx playwright install chromium
   ```
   The API tests do not need a browser, so you can skip this step if you only run `npm run test:api`.

> 💡 All commands below are run from the `playwright-ts` folder.

### 🧪 How to Run

> 📌 All commands are defined in the `scripts` field of `package.json`.

| Command | Description |
| --- | --- |
| `npm run typecheck` | Check types in all TypeScript files |
| `npm test` | Run all tests |
| `npm run test:smoke` | Run only smoke tests |
| `npm run test:positive` | Run only positive tests |
| `npm run test:negative` | Run only negative tests |
| `npm run test:api` | Run only the `restful-booker` API tests |
| `npm run test:ui` | Run only the UI tests. The `ui-setup` project logs in as admin first |
| `BASE_URL=<url> npm run test:api` | Run the API tests against a different `restful-booker` base URL |
| `UI_BASE_URL=<url> npm run test:ui` | Run the UI tests against a different platform base URL |
| `npm run report` | Open the latest HTML report in the browser |

### 🏷️ Layer Comments

Every `export` in `src/` and every project in `playwright.config.ts` has a comment on the line above it that says **which layer uses it**. A helper is any supporting code in `src/`: a type, a constant, a class, a function, or a fixture.

| Comment | Used for |
| --- | --- |
| `// API helper` | Code used only by the `restful-booker` API tests |
| `// UI helper` | Code used only by the UI tests, including the platform API client that prepares data for them |
| `// Shared (API + UI)` | Code used by both layers |

The label follows **who uses the code today**. Check it with `grep -rn "<name>" src tests`, and list everything in one layer with `grep -rn "// UI helper" src`.

---

## 🔁 python-bdd vs playwright-ts

This table compares the two `restful-booker` API suites. The UI tests exist only in `playwright-ts`.

| Concept | python-bdd | playwright-ts |
| --- | --- | --- |
| **Runner config** | `pytest.ini` | `playwright.config.ts` |
| **Dependencies** | `requirements.txt` | `package.json` + `package-lock.json` |
| **Install** | `pip install -r requirements.txt` | `npm ci` |
| **API calls** | Functions in `utils/api_client.py` | `BookingClient` class in `src/clients/booking-client.ts` |
| **Test data** | `build_booking_payload()` in `utils/booking_data.py` | `buildBookingPayload(overrides)` in `src/data/booking-data.ts` |
| **Fixtures** | `@pytest.fixture` in `tests/conftest.py`, hooks in `features/environment.py` | `test.extend` in `src/fixtures/fixtures.ts` |
| **Setup and cleanup boundary** | `yield` | `await use(...)` |
| **Shared token** | `@pytest.fixture(scope="session")` | `{ scope: 'worker' }` |
| **Data-driven tests** | `Scenario Outline` + `Examples` | `for` loop over an array of cases |
| **Tags** | `@smoke` above a scenario | `{ tag: ['@smoke', '@positive'] }` |
| **Run smoke tests** | `behave -t @smoke` | `npm run test:smoke` |
| **Different base URL** | `behave -D base_url=<url>` | `BASE_URL=<url> npm run test:api` |
| **Assertion** | `assert response.status_code == 200` | `expect(response.status()).toBe(200)` |

---

## 🤖 CI

Every push and pull request runs the `Tests` workflow on GitHub Actions ([`.github/workflows/tests.yml`](.github/workflows/tests.yml)). It has **three jobs that run in parallel**:

| Job | Description |
| --- | --- |
| `python-bdd` | Installs the dependencies, then runs `pytest -v` and `behave` |
| `playwright-api` | Installs the dependencies with `npm ci`, runs `npm run typecheck`, then runs `npm run test:api`. It does not install a browser |
| `playwright-ui` | Installs the dependencies with `npm ci`, runs `npm run typecheck`, installs Chromium with its system dependencies, then runs `npm run test:ui` |

The Playwright tests are split into two jobs, so a failed browser install never blocks the API tests, and a red job shows right away which layer failed.

Each Playwright job uploads its HTML report as an artifact (`playwright-report-api` and `playwright-report-ui`) **on every run, including failed runs**. You can download them from the run summary page in the [Actions tab](https://github.com/azmi72/qa-automation-portfolio/actions). In CI, **`test.only` is not allowed** and **failed tests are retried once**. A retried UI test also records a **trace** (every step with screenshots, network requests, and console logs), which you can open from the report.

The saved admin session is not in the repository. The `ui-setup` project logs in and creates a new one on the runner before the UI tests start.

---

## 🔍 Findings

The tests assert the **documented or actual behavior**, and differences from common conventions are recorded below.

### restful-booker

Both API suites assert these behaviors.

| No | Endpoint | Expected | Actual | Notes |
| --- | --- | --- | --- | --- |
| 1 | `GET /ping` | `200` (or `204`) | `201 Created` | `201` means a new resource was created, which does not fit a health check. |
| 2 | `POST /booking` | `201` (REST convention) | `200`, as documented in `/apidoc` | Tests assert `200` to follow the documentation. The difference from REST conventions is worth discussing with the developers. |
| 3 | `PUT /booking/{id}` with no token or an invalid token | `401` | `403 Forbidden` | The request fails authentication, so `401` is expected. `/apidoc` does not document this case, so tests assert `403`. |
| 4 | `DELETE /booking/{id}` | `200` or `204` | `201`, as documented in `/apidoc` | `201` means a new resource was created, which does not fit a delete. Tests assert `201` to follow the documentation. |
| 5 | Error responses (`403`, `404`) | JSON body, consistent with success responses | Plain text `Forbidden`, `Not Found` | Clients must read error responses with `.text` in Python or `.text()` in Playwright instead of `.json()`. |
| 6 | `POST /booking` without `firstname` or with an empty body `{}` | `400` | `500 Internal Server Error` | A `5xx` status means the server is at fault, but the cause is client input. This shows that input validation is missing. |

### Restful-Booker Platform

Found by the UI suite. The accessibility findings were checked in the browser DevTools (Elements panel and accessibility tree).

| No | Where | Expected | Actual | Evidence |
| --- | --- | --- | --- | --- |
| P1 | Contact form, `Message` field | The label is linked to the text area, so `getByLabel('Message')` finds it and screen readers read the field name | The label has `for="message"`, but the text area has `id="description"` | DevTools. The tests use `getByTestId('ContactDescription')` instead |
| P2 | Booking form, `Check In` and `Check Out` fields | Each label is linked to its input | The labels point to `id` values that the inputs do not have | DevTools |
| P3 | Contact form error box | The error box has `role="alert"`, so screen readers announce the errors | The error box has no `role="alert"` | DevTools |
| P4 | `POST /api/auth/login` with a wrong password | `401 Unauthorized` | `403 Forbidden` | `platform-api.spec.ts` asserts `403` |
| P5 | Navbar on `/admin` before login | The `Logout` button is hidden until the admin logs in | `Logout` is visible on the login page, and clicking it opens the home page | Manual check |
| P6 | Delete icons on `/admin/message` and `/admin/rooms` | A button with an accessible name, such as `Delete room 101` | A `<span>` with no `button` role and no `aria-label`, so screen readers cannot name it | DevTools. `AdminRoomsPage` uses the `.roomDelete` class instead |
| P7 | `Our Rooms` section on the home page | Every room from the API is shown, or the section links to the full list | Only the first 3 rooms are shown, because the page code keeps `slice(0, 3)` of the list. `/ui-api/room` returns every room | Playwright trace and the page JavaScript. It might be intended, so a product owner or developer should confirm |
| P8 | Room card images on the home page | The `alt` text matches the room type | Every image has `alt="Single Room"`, including `Double` and `Suite` rooms | DevTools |
