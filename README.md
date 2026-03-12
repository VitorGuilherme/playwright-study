# 🧪 Playwright Automation Project

This project contains automated tests built with **Playwright** to validate both **UI flows** and **API endpoints**.

The goal of this repository is to demonstrate good automation practices such as:

- End-to-End UI testing
- API testing
- Page Object Model (POM)
- Test data generation
- API schema validation

---

# 🚀 Tech Stack

The project uses the following tools and libraries:

- **Playwright** – UI and API test automation
- **Node.js**
- **Faker.js** – dynamic test data generation
- **Zod** – API schema validation

Main dependencies:

- `@playwright/test`
- `@faker-js/faker`
- `zod`

---

# 📂 Project Structure


project
│
├── pages
│ └── LoginPage.js
│
├── tests
│ ├── login.spec.js
│ └── user.spec.js
│
├── data
│ └── users.js
│
├── fixtures
│ ├── generators.js
│ └── schemas.js
│
├── services
│ └── user.service.js
│
├── playwright.config.js
├── package.json
└── README.md


---

# 🧩 Test Layers

## UI Tests

UI tests validate the authentication flow of the application using **Playwright browser automation**.

Covered scenarios:

- Page load validation
- Successful login
- Login without username
- Login without password
- Login with invalid credentials
- Logout flow

The tests use the **Page Object Model** pattern to separate test logic from UI selectors.

---

## API Tests

API tests validate the **user registration endpoint**.

Covered scenarios:

- Successful user creation
- Response schema validation
- Invalid email validation
- Short password validation

The tests validate:

- HTTP status codes
- Response structure
- Error messages

---

# 🧱 Architecture

The project separates responsibilities into different layers.

### Pages

Contains **Page Objects** used by UI tests.

Example:

`LoginPage.js`

Encapsulates UI elements and actions such as:

- username input
- password input
- login button
- login action
- page navigation

---

### Services

Contains **API service classes** responsible for HTTP requests.

Example:

`user.service.js`

Methods:

- `createUser()`
- `getUserById()`
- `deleteUser()`

This abstraction keeps API logic separate from the tests.

---

### Fixtures

Reusable utilities used by the tests.

#### generators.js

Uses **Faker** to generate dynamic test data such as:

- valid users
- invalid email users
- short password users

#### schemas.js

Defines **Zod schemas** used to validate API responses.

Example validations:

- successful registration response
- invalid email error response
- invalid password error response

---

### Data

Static test data used across UI tests.

Example:

`users.js`

Contains:

- valid user credentials
- invalid user credentials

---

# ⚙️ Playwright Configuration

The project uses a centralized configuration file:


playwright.config.js


Key configurations include:

- parallel test execution
- Chromium browser execution
- baseURL configuration
- HTML report generation
- trace collection on failures

---

# ▶️ Running the Project

## Install dependencies


npm install


---

## Install Playwright browsers


npx playwright install


---

## Run all tests


npx playwright test


---

## Open the HTML report


npx playwright show-report


---

# 📊 Testing Practices

This project demonstrates several QA automation practices:

- Page Object Model
- Separation between test logic and services
- Dynamic test data generation
- API schema validation
- Positive and negative testing
- Clear and readable assertions

---

# 🧠 Possible Improvements

Future improvements could include:

- CI/CD integration (GitHub Actions)
- Multi-browser execution
- Custom test reports
- Environment configuration
- Contract testing
- Test tagging and filtering

---

# 👨‍💻 Author

QA Automation project built using **Playwright** to demonstrate UI and API testing st
