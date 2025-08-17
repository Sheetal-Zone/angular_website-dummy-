# Angular Web App Project

A modern Angular web application with comprehensive E2E testing suite, restructured for clean separation of concerns.

## 🏗️ Project Structure

```
├── website/                 # Frontend and Backend Application
│   ├── src/                # Angular source code
│   ├── backend/            # Express.js backend server
│   ├── angular.json        # Angular configuration
│   ├── tsconfig*.json      # TypeScript configuration
│   └── package.json        # Website dependencies
├── e2e-tests/              # End-to-End Testing Suite
│   ├── cypress/            # Cypress test files
│   ├── cypress.config.ts   # Cypress configuration
│   └── package.json        # E2E testing dependencies
└── package.json            # Root project management
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Angular CLI (v17)

### Installation
```bash
# Install all dependencies for both projects
npm run install:all

# Or install separately:
npm run website:install      # Install website dependencies
npm run test:e2e:install    # Install E2E testing dependencies
```

## 🌐 Running the Website

### Frontend (Angular)
```bash
# From root directory
npm run website:start       # Start Angular dev server
npm run website:dev         # Start Angular dev server (alias)
npm run website:build       # Build for production

# From website directory
cd website
npm start                   # Start Angular dev server
npm run dev                 # Start Angular dev server (alias)
npm run build               # Build for production
```

### Backend (Express.js)
```bash
# From root directory
npm run website:backend     # Start backend server
npm run website:backend:dev # Start backend in development mode

# From website/backend directory
cd website/backend
npm start                   # Start backend server
npm run dev                 # Start backend in development mode
```

### Run Both Frontend and Backend
```bash
# From root directory
npm run start:all          # Start both frontend and backend
npm run dev:all            # Start both in development mode
```

## 🧪 Running E2E Tests

### All Tests
```bash
# From root directory
npm run test:e2e           # Run all E2E tests
npm run test:e2e:all       # Run all E2E tests (alias)

# From e2e-tests directory
cd e2e-tests
npm run test:e2e           # Run all E2E tests
```

### Specific Test Suites
```bash
# From root directory
npm run test:e2e:login     # Run login tests only
npm run test:e2e:feedback  # Run feedback tests only
npm run test:e2e:api       # Run API tests only
npm run test:e2e:navigation # Run navigation tests only
npm run test:e2e:validation # Run validation tests only

# From e2e-tests directory
cd e2e-tests
npm run test:e2e:login     # Run login tests only
# ... etc
```

### Interactive Testing
```bash
# From root directory
npm run test:e2e:open      # Open Cypress Test Runner

# From e2e-tests directory
cd e2e-tests
npm run test:e2e:open      # Open Cypress Test Runner
```

## 📁 Directory Details

### Website (`/website`)
- **Frontend**: Angular 17 application with modern UI components
- **Backend**: Express.js server with RESTful API endpoints
- **Features**: Authentication, routing, forms, state management
- **Port**: Frontend runs on `localhost:4200`, Backend on `localhost:3000`

### E2E Tests (`/e2e-tests`)
- **Framework**: Cypress for end-to-end testing
- **Coverage**: Login, navigation, forms, API integration, validation
- **Configuration**: Optimized for testing the website application
- **Reports**: Screenshots and videos on test failures

## 🔧 Development Workflow

1. **Start Development Environment**:
   ```bash
   npm run dev:all
   ```

2. **Run Tests** (in another terminal):
   ```bash
   npm run test:e2e:open
   ```

3. **Make Changes**: Edit files in `website/src/` or `website/backend/`

4. **Test Changes**: Run relevant E2E tests to ensure functionality

## 📝 Available Scripts

### Root Level
- `npm run install:all` - Install all dependencies
- `npm run start:all` - Start both frontend and backend
- `npm run dev:all` - Start both in development mode

### Website
- `npm run website:start` - Start Angular app
- `npm run website:backend` - Start backend server
- `npm run website:build` - Build for production

### E2E Testing
- `npm run test:e2e` - Run all E2E tests
- `npm run test:e2e:open` - Open Cypress Test Runner
- `npm run test:e2e:login` - Run login tests only

## 🌟 Features

### Frontend (Angular)
- ✅ Modern Angular 17 architecture
- ✅ Responsive design with clean UI components
- ✅ Route guards and authentication
- ✅ Form validation and submission
- ✅ State management with RxJS

### Backend (Express.js)
- ✅ RESTful API endpoints
- ✅ CORS support
- ✅ Environment configuration
- ✅ Health check endpoints

### E2E Testing (Cypress)
- ✅ Comprehensive test coverage
- ✅ Visual testing with screenshots
- ✅ API testing and validation
- ✅ User interaction testing
- ✅ Cross-browser compatibility

## 🚨 Troubleshooting

### Port Conflicts
- Frontend: Change port in `website/angular.json` if 4200 is busy
- Backend: Change port in `website/backend/.env` if 3000 is busy

### Dependencies Issues
```bash
# Clear all node_modules and reinstall
rm -rf node_modules website/node_modules website/backend/node_modules e2e-tests/node_modules
npm run install:all
```

### Cypress Issues
```bash
# Clear Cypress cache
cd e2e-tests
npx cypress cache clear
```

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Cypress Documentation](https://docs.cypress.io/)
- [Express.js Documentation](https://expressjs.com/)

## 🤝 Contributing

1. Make changes in the appropriate directory (`website/` or `e2e-tests/`)
2. Run relevant tests to ensure functionality
3. Update documentation as needed
4. Commit changes with descriptive messages

---

**Happy Coding! 🎉**
