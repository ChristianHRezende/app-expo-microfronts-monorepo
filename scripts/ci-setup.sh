#!/bin/bash

# CI/CD Setup Script for React Native Monorepo
# This script helps set up environment-specific configurations

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}[SETUP]${NC} $1"
}

# Function to load environment variables
load_env() {
    local env_file="$1"
    if [ -f "$env_file" ]; then
        print_status "Loading environment variables from $env_file"
        export $(grep -v '^#' "$env_file" | xargs)
    else
        print_warning "Environment file $env_file not found"
    fi
}

# Function to setup Node.js environment
setup_node() {
    print_header "Setting up Node.js environment"
    
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        print_status "Node.js version: $NODE_VERSION"
    else
        print_error "Node.js is not installed"
        exit 1
    fi
    
    if command -v yarn &> /dev/null; then
        YARN_VERSION=$(yarn --version)
        print_status "Yarn version: $YARN_VERSION"
    else
        print_error "Yarn is not installed"
        exit 1
    fi
}

# Function to install dependencies with caching
install_dependencies() {
    print_header "Installing dependencies"
    
    # Check if yarn.lock exists
    if [ ! -f "yarn.lock" ]; then
        print_error "yarn.lock not found. Please run 'yarn install' first."
        exit 1
    fi
    
    # Install dependencies
    yarn install --frozen-lockfile --prefer-offline
    print_status "Dependencies installed successfully"
}

# Function to run linting on changed files
run_lint_on_changed() {
    print_header "Running ESLint on changed files"
    
    # Get changed files
    if [ -n "$GITHUB_BASE_REF" ]; then
        # In GitHub Actions PR context
        CHANGED_FILES=$(git diff --name-only origin/$GITHUB_BASE_REF...HEAD | grep -E '\.(js|jsx|ts|tsx)$' || true)
    elif [ -n "$1" ]; then
        # Custom base branch provided
        CHANGED_FILES=$(git diff --name-only $1...HEAD | grep -E '\.(js|jsx|ts|tsx)$' || true)
    else
        # Default to comparing with main
        CHANGED_FILES=$(git diff --name-only main...HEAD | grep -E '\.(js|jsx|ts|tsx)$' || true)
    fi
    
    if [ -n "$CHANGED_FILES" ]; then
        print_status "Running ESLint on changed files:"
        echo "$CHANGED_FILES"
        yarn lint $CHANGED_FILES
        print_status "ESLint passed on all changed files"
    else
        print_status "No JavaScript/TypeScript files changed"
    fi
}

# Function to run tests for changed workspaces
run_tests_on_changed() {
    print_header "Running tests on changed workspaces"
    
    local base_branch=${1:-main}
    
    # Check which workspaces have changes
    WORKSPACES=("root-app" "mf-person" "shared")
    CHANGED_WORKSPACES=()
    
    for workspace in "${WORKSPACES[@]}"; do
        if [ "$workspace" = "shared" ]; then
            workspace_path="packages/shared"
        else
            workspace_path="apps/$workspace"
        fi
        
        if git diff --quiet $base_branch...HEAD -- "$workspace_path"; then
            print_status "No changes in $workspace"
        else
            print_status "Changes detected in $workspace"
            CHANGED_WORKSPACES+=($workspace)
        fi
    done
    
    if [ ${#CHANGED_WORKSPACES[@]} -eq 0 ]; then
        print_status "No workspaces have changes, running all tests"
        yarn test:ci
    else
        for workspace in "${CHANGED_WORKSPACES[@]}"; do
            print_status "Running tests for $workspace"
            yarn test:ci --selectProjects=$workspace
        done
    fi
}

# Function to build applications
build_apps() {
    local platform="$1"
    local build_type="$2"
    
    print_header "Building $platform app ($build_type)"
    
    cd apps/root-app
    
    case $platform in
        "android")
            if [ "$build_type" = "release" ]; then
                ./android/gradlew assembleRelease -p android
            else
                ./android/gradlew assembleDebug -p android
            fi
            ;;
        "ios")
            # Install CocoaPods first
            yarn pod-install
            
            if [ "$build_type" = "release" ]; then
                xcodebuild -workspace ios/rootapp.xcworkspace -scheme rootapp -configuration Release -sdk iphonesimulator -derivedDataPath ios/build
            else
                xcodebuild -workspace ios/rootapp.xcworkspace -scheme rootapp -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build
            fi
            ;;
        *)
            print_error "Unknown platform: $platform"
            exit 1
            ;;
    esac
    
    cd ../..
    print_status "$platform $build_type build completed"
}

# Function to run E2E tests
run_e2e_tests() {
    local platform="$1"
    
    print_header "Running E2E tests on $platform"
    
    case $platform in
        "ios")
            yarn build:e2e:ios
            yarn test:e2e:ios
            ;;
        "android")
            yarn build:e2e:android
            yarn test:e2e:android
            ;;
        *)
            print_error "Unknown platform: $platform"
            exit 1
            ;;
    esac
    
    print_status "E2E tests completed on $platform"
}

# Function to validate environment
validate_environment() {
    local env_name="$1"
    
    print_header "Validating $env_name environment"
    
    case $env_name in
        "development")
            # Check development requirements
            if [ -z "$DEBUG_MODE" ]; then
                print_warning "DEBUG_MODE not set, defaulting to true"
                export DEBUG_MODE=true
            fi
            ;;
        "release")
            # Check release requirements
            if [ -z "$EXPO_TOKEN" ] && [ "$CI" = "true" ]; then
                print_error "EXPO_TOKEN is required for release environment"
                exit 1
            fi
            ;;
        "production")
            # Check production requirements
            if [ -z "$EXPO_TOKEN" ] && [ "$CI" = "true" ]; then
                print_error "EXPO_TOKEN is required for production environment"
                exit 1
            fi
            if [ "$ENABLE_SECURITY_CHECKS" != "true" ]; then
                print_warning "Security checks should be enabled in production"
            fi
            ;;
    esac
    
    print_status "$env_name environment validation completed"
}

# Main function
main() {
    local command="$1"
    local env="${2:-development}"
    
    print_header "CI/CD Setup Script"
    print_status "Command: $command"
    print_status "Environment: $env"
    
    # Load environment variables
    if [ -f ".github/environments/${env}.env" ]; then
        load_env ".github/environments/${env}.env"
    fi
    
    case $command in
        "setup")
            setup_node
            install_dependencies
            validate_environment "$env"
            ;;
        "lint")
            setup_node
            install_dependencies
            run_lint_on_changed "$3"
            ;;
        "test")
            setup_node
            install_dependencies
            run_tests_on_changed "$3"
            ;;
        "build")
            local platform="$3"
            local build_type="$4"
            setup_node
            install_dependencies
            validate_environment "$env"
            build_apps "$platform" "$build_type"
            ;;
        "e2e")
            local platform="$3"
            setup_node
            install_dependencies
            validate_environment "$env"
            run_e2e_tests "$platform"
            ;;
        "full")
            setup_node
            install_dependencies
            validate_environment "$env"
            run_lint_on_changed
            run_tests_on_changed
            print_status "Full CI pipeline completed successfully"
            ;;
        *)
            echo "Usage: $0 {setup|lint|test|build|e2e|full} [environment] [additional_args...]"
            echo ""
            echo "Commands:"
            echo "  setup     - Setup Node.js environment and install dependencies"
            echo "  lint      - Run ESLint on changed files"
            echo "  test      - Run tests on changed workspaces"
            echo "  build     - Build applications (requires platform and build_type)"
            echo "  e2e       - Run E2E tests (requires platform)"
            echo "  full      - Run complete CI pipeline"
            echo ""
            echo "Environments: development, release, production"
            echo ""
            echo "Examples:"
            echo "  $0 setup development"
            echo "  $0 lint development main"
            echo "  $0 build release android debug"
            echo "  $0 e2e production ios"
            exit 1
            ;;
    esac
    
    print_status "Script completed successfully"
}

# Run main function with all arguments
main "$@"
