#!/bin/bash

# Setup script for MergePilot test repository
# This script creates all branches with conflicting changes

echo "🚀 Setting up MergePilot test repository..."

# Initialize git if not already done
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Base repository for testing MergePilot"
    echo "✅ Git repository initialized"
fi

# Create feature/add-login branch
echo "🌿 Creating feature/add-login branch..."
git checkout -b feature/add-login 2>/dev/null || git checkout feature/add-login
cp src/auth-login-branch.js src/auth.js
git add src/auth.js
git commit -m "Add login functionality with validation and JWT tokens" 2>/dev/null || echo "Already committed"
echo "✅ feature/add-login branch ready"

# Create feature/add-auth branch
echo "🌿 Creating feature/add-auth branch..."
git checkout main 2>/dev/null || git checkout -b main
cp src/auth-auth-branch.js src/auth.js
git checkout -b feature/add-auth 2>/dev/null || (git checkout feature/add-auth && cp src/auth-auth-branch.js src/auth.js)
git add src/auth.js
git commit -m "Add complete authentication system with registration and sessions" 2>/dev/null || echo "Already committed"
echo "✅ feature/add-auth branch ready"

# Create feature/add-dashboard branch
echo "🌿 Creating feature/add-dashboard branch..."
git checkout main
cp src/dashboard-enhanced.js src/dashboard.js
git checkout -b feature/add-dashboard 2>/dev/null || (git checkout feature/add-dashboard && cp src/dashboard-enhanced.js src/dashboard.js)
git add src/dashboard.js
git commit -m "Add dashboard with widgets and theme support" 2>/dev/null || echo "Already committed"
echo "✅ feature/add-dashboard branch ready"

# Create feature/update-api branch
echo "🌿 Creating feature/update-api branch..."
git checkout main
cp src/api-updated.js src/api.js
git checkout -b feature/update-api 2>/dev/null || (git checkout feature/update-api && cp src/api-updated.js src/api.js)
git add src/api.js
git commit -m "Update API with authentication middleware and new endpoints" 2>/dev/null || echo "Already committed"
echo "✅ feature/update-api branch ready"

# Return to main
git checkout main
cp src/auth.js src/auth.js 2>/dev/null || true

echo ""
echo "✅ All branches created successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Create a new repository on GitHub"
echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/mergepilot-test-repo.git"
echo "3. Run: git push -u origin main"
echo "4. Run: git push -u origin feature/add-login"
echo "5. Run: git push -u origin feature/add-auth"
echo "6. Run: git push -u origin feature/add-dashboard"
echo "7. Run: git push -u origin feature/update-api"
echo "8. Create 4 Pull Requests on GitHub"
echo "9. Test MergePilot with: /merge-pilot merge 2,3,4"
echo ""
