# CI/CD Pipeline Documentation

This document describes the comprehensive CI/CD pipeline setup for the React Native monorepo with microfrontends.

## Overview

The CI/CD pipeline is designed with best practices in mind, featuring:
- ✅ Environment separation (Development, Release, Production)
- ✅ Optimized caching for faster builds
- ✅ Security scanning and vulnerability checks
- ✅ Automated testing with E2E validation
- ✅ Dependency management and updates
- ✅ Performance optimization

## Pipeline Structure

### 1. Main CI Pipeline (`ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

**Jobs:**

#### Code Quality & Validation (Development Environment)
- Runs on PR events or `develop` branch
- ESLint validation on changed files only
- TypeScript type checking
- Uses caching for dependencies

#### Unit Tests (Development & Release Environment)
- Matrix strategy for all workspaces (`root-app`, `mf-person`, `shared`)
- Runs tests only for changed workspaces (optimized)
- Coverage reporting with Codecov integration
- Parallel execution for faster results

#### Build Process (Release Environment)
- Supports both Android and iOS platforms
- Debug builds for `develop`, Release builds for `main`
- Comprehensive caching (Gradle, CocoaPods, Node modules)
- Build artifacts uploaded for 7 days retention

#### Security Scan
- Dependency vulnerability scanning
- CodeQL analysis for code security
- Runs on both `main` and `develop` branches

### 2. Production Pipeline (`production.yml`)

**Triggers:**
- Release publication
- Manual workflow dispatch

**Jobs:**

#### Build Production Release
- Production-ready builds for both platforms
- Environment-specific configurations
- 30-day artifact retention
- Optimized for release deployment

#### E2E Tests
- Detox integration for comprehensive testing
- Runs on macOS runners with simulators/emulators
- Tests critical user flows
- Artifact collection for debugging

#### Deploy to App Stores
- EAS CLI integration for Expo deployments
- Automated submission to app stores
- Only runs on actual releases

#### Notification
- Status reporting for deployment results
- Success/failure notifications

### 3. Maintenance Pipeline (`maintenance.yml`)

**Triggers:**
- Weekly schedule (Sundays at 2 AM UTC)
- Manual dispatch

**Jobs:**
- Dependency update checks
- Security audit reports
- Code quality metrics
- Artifact cleanup
- Weekly summary reports

## Environment Configuration

### Development Environment
- Debug mode enabled
- Development API endpoints
- Enhanced logging
- Flipper integration
- Remote debugging enabled

### Release Environment
- Staging API endpoints
- Analytics enabled
- Crash reporting active
- Performance monitoring
- Security checks

### Production Environment
- Production API endpoints
- Maximum security settings
- SSL pinning enabled
- Minimal logging
- Performance optimized

## Security Features

### Branch Protection
- Required status checks
- Pull request reviews mandatory
- Stale review dismissal
- Push restrictions

### Environment Protection
- Required reviewers for production
- Deployment timers
- Branch-specific deployment policies

### Secret Management
- Environment-specific secrets
- Secure credential handling
- Audit trail for access

## Performance Optimizations

### Caching Strategy
- **Node Modules**: Cached using yarn.lock hash
- **Gradle**: Android build cache
- **CocoaPods**: iOS dependency cache
- **Dependency Cache**: Multi-level caching

### Parallel Execution
- Matrix builds for multiple platforms
- Concurrent workspace testing
- Parallel artifact generation

### Selective Execution
- Changed file detection
- Workspace-specific testing
- Conditional job execution

## Usage

### Local Development
```bash
# Setup environment
yarn ci:setup development

# Run linting on changed files
yarn ci:lint development

# Run tests for changed workspaces
yarn ci:test development

# Full CI pipeline locally
yarn ci:full development
```

### Manual Builds
```bash
# Build Android debug
yarn ci:build development android debug

# Build iOS release
yarn ci:build release ios release

# Run E2E tests
yarn ci:e2e production ios
```

### Environment Variables

#### Required Secrets
- `EXPO_TOKEN`: Expo authentication
- `CODECOV_TOKEN`: Coverage reporting
- `APPLE_ID`: iOS deployment
- `GOOGLE_SERVICE_ACCOUNT_KEY`: Android deployment

#### Optional Secrets
- `SLACK_WEBHOOK`: Notifications
- `SENTRY_DSN`: Error tracking

## Monitoring and Reporting

### Coverage Reports
- Codecov integration
- Per-workspace coverage
- Historical tracking
- Pull request annotations

### Security Reports
- Weekly vulnerability scans
- Dependency audit results
- CodeQL security analysis
- Compliance reporting

### Performance Metrics
- Build time tracking
- Test execution times
- Artifact size monitoring
- Pipeline efficiency metrics

## Troubleshooting

### Common Issues

#### Build Failures
1. Check dependency cache invalidation
2. Verify environment variables
3. Review platform-specific logs
4. Check artifact storage limits

#### Test Failures
1. Review changed file detection
2. Check workspace isolation
3. Verify test environment setup
4. Review E2E simulator/emulator status

#### Deployment Issues
1. Verify secret configuration
2. Check environment protection rules
3. Review app store credentials
4. Validate build artifacts

### Debug Commands
```bash
# Validate environment
./scripts/ci-setup.sh setup production

# Check changed files
git diff --name-only main...HEAD

# Manual dependency install
yarn install --frozen-lockfile

# Test specific workspace
yarn test:ci --selectProjects=root-app
```

## Best Practices

### Development Workflow
1. Create feature branches from `develop`
2. Ensure all tests pass locally
3. Submit PR with clear description
4. Address CI feedback promptly
5. Merge only after approval

### Release Process
1. Merge `develop` to `main` for releases
2. Create GitHub release with tags
3. Monitor production deployment
4. Validate E2E test results
5. Monitor app store deployment

### Maintenance
1. Review weekly maintenance reports
2. Address security vulnerabilities promptly
3. Update dependencies regularly
4. Monitor pipeline performance
5. Optimize based on metrics

## Migration Guide

### From Existing Setup
1. Backup existing CI configuration
2. Update branch protection rules
3. Configure environment secrets
4. Test pipeline with feature branch
5. Gradually migrate workflows

### Adding New Workspaces
1. Update `jest.config.js` projects
2. Add workspace to CI matrix
3. Configure workspace-specific settings
4. Update dependency management
5. Test isolation and builds

## Support and Maintenance

For questions or issues with the CI/CD pipeline:
1. Check this documentation first
2. Review GitHub Actions logs
3. Consult team leads for approvals
4. Create issues for pipeline improvements
5. Update documentation for changes

---

**Last Updated:** $(date)
**Version:** 1.0.0
**Maintained by:** DevOps Team
