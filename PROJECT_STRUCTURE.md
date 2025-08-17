# Project Structure Documentation

## 🏗️ Final Project Structure

```
angular-web-app-project/
├── website/                          # Frontend and Backend Application
│   ├── src/                         # Angular source code
│   │   └── app/
│   │       ├── components/          # Angular components
│   │       │   ├── dashboard/       # Dashboard component
│   │       │   ├── feedback/        # Feedback form component
│   │       │   ├── home/            # Home page component
│   │       │   ├── login/           # Login component
│   │       │   └── profile/         # Profile component
│   │       ├── guards/              # Route guards
│   │       │   └── auth.guard.ts    # Authentication guard
│   │       ├── services/            # Application services
│   │       │   ├── api.service.ts   # API service
│   │       │   └── auth.service.ts  # Authentication service
│   │       ├── app.component.ts     # Main app component
│   │       ├── app.config.ts        # App configuration
│   │       └── app.routes.ts        # Application routes
│   ├── backend/                     # Express.js backend server
│   │   ├── server.js                # Main server file
│   │   ├── package.json             # Backend dependencies
│   │   └── env.example              # Environment variables template
│   ├── angular.json                 # Angular configuration
│   ├── tsconfig*.json               # TypeScript configuration
│   └── package.json                 # Website dependencies
├── e2e-tests/                       # End-to-End Testing Suite
│   ├── cypress/                     # Cypress test framework
│   │   ├── e2e/                     # Test specifications
│   │   │   ├── login.cy.ts          # Login tests
│   │   │   ├── navigation.cy.ts     # Navigation tests
│   │   │   ├── feedback-form.cy.ts  # Feedback form tests
│   │   │   ├── api-button-click.cy.ts # API interaction tests
│   │   │   └── api-response-validation.cy.ts # API validation tests
│   │   ├── support/                  # Test support files
│   │   ├── screenshots/              # Test failure screenshots
│   │   └── downloads/                # Test downloads
│   ├── cypress.config.ts             # Cypress configuration
│   └── package.json                  # E2E testing dependencies
├── README.md                         # Main project documentation
├── PROJECT_STRUCTURE.md              # This file
├── package.json                      # Root project management
└── .gitignore                        # Git ignore rules
```

## 🧹 Cleanup Summary

### Files Removed
- ✅ `INSTAGRAM_INTEGRATION_README.md` - Instagram integration documentation
- ✅ `test-instagram.js` - Instagram test script
- ✅ `instagram-carousel.cy.ts` - Instagram carousel tests
- ✅ `simple-test.cy.ts` - Simple test file
- ✅ `simple-login-test.cy.ts` - Simple login test file
- ✅ Root `package-lock.json` - Duplicate dependency lock file
- ✅ Root `node_modules/` - Duplicate dependencies

### Components Removed
- ✅ `InstagramCarouselComponent` - Instagram carousel component
- ✅ `InstagramService` - Instagram API service
- ✅ Instagram-related backend endpoints
- ✅ Instagram environment variables

### Dependencies Cleaned
- ✅ Removed `axios` from backend (no longer needed)
- ✅ Removed Instagram-related scripts
- ✅ Cleaned up package.json files

## 🚀 How to Run

### From Root Directory
```bash
# Install all dependencies
npm run install:all

# Start both frontend and backend
npm run start:all

# Run E2E tests
npm run test:e2e
```

### From Website Directory
```bash
cd website

# Install dependencies
npm run install:all

# Start Angular app
npm start

# Start backend
npm run backend
```

### From E2E Tests Directory
```bash
cd e2e-tests

# Install dependencies
npm install

# Run all tests
npm run test:e2e

# Open Cypress Test Runner
npm run test:e2e:open
```

## 📊 Test Coverage

### E2E Test Files (5 total)
1. **`login.cy.ts`** - User authentication and login flow
2. **`navigation.cy.ts`** - Route navigation and guards
3. **`feedback-form.cy.ts`** - Form submission and validation
4. **`api-button-click.cy.ts`** - API interaction testing
5. **`api-response-validation.cy.ts`** - API response validation

### Test Categories
- ✅ **Authentication**: Login, logout, route protection
- ✅ **Navigation**: Route changes, navigation state
- ✅ **Forms**: Input validation, submission handling
- ✅ **API**: HTTP requests, response handling
- ✅ **UI**: Component rendering, user interactions

## 🔧 Configuration

### Ports
- **Frontend**: `localhost:4200` (Angular dev server)
- **Backend**: `localhost:3000` (Express.js server)

### Environment
- **Frontend**: Angular development mode
- **Backend**: Node.js development environment
- **Testing**: Cypress with custom configuration

## 📝 Maintenance Notes

### Adding New Components
1. Create component in `website/src/app/components/`
2. Add route in `website/src/app/app.routes.ts`
3. Update navigation if needed
4. Add corresponding E2E tests in `e2e-tests/cypress/e2e/`

### Adding New Tests
1. Create test file in `e2e-tests/cypress/e2e/`
2. Follow naming convention: `feature-name.cy.ts`
3. Add test script to `e2e-tests/package.json`
4. Update root `package.json` scripts if needed

### Backend API Changes
1. Modify `website/backend/server.js`
2. Update environment variables in `website/backend/env.example`
3. Test with relevant E2E tests
4. Update API service in frontend if needed

---

**Project restructuring completed successfully! 🎉**
