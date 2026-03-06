# Git Setup Instructions

Since git operations require permissions, follow these steps to set up the test repository:

## Step 1: Initialize Git Repository

```bash
cd test-repo
git init
git add .
git commit -m "Initial commit: Base repository for testing MergePilot"
```

## Step 2: Create feature/add-login Branch

```bash
git checkout -b feature/add-login

# Replace src/auth.js with the login version
cp src/auth-login-branch.js src/auth.js
git add src/auth.js
git commit -m "Add login functionality with validation and JWT tokens"
```

## Step 3: Create feature/add-auth Branch

```bash
git checkout main
git checkout -b feature/add-auth

# Replace src/auth.js with the auth version
cp src/auth-auth-branch.js src/auth.js
git add src/auth.js
git commit -m "Add complete authentication system with registration and sessions"
```

## Step 4: Create feature/add-dashboard Branch

```bash
git checkout main
git checkout -b feature/add-dashboard

# Replace src/dashboard.js with the enhanced version
cp src/dashboard-enhanced.js src/dashboard.js
git add src/dashboard.js
git commit -m "Add dashboard with widgets and theme support"
```

## Step 5: Create feature/update-api Branch

```bash
git checkout main
git checkout -b feature/update-api

# Replace src/api.js with the updated version
cp src/api-updated.js src/api.js
git add src/api.js
git commit -m "Update API with authentication middleware and new endpoints"
```

## Step 6: Push to GitHub

```bash
# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/mergepilot-test-repo.git

# Push main branch
git checkout main
git push -u origin main

# Push all feature branches
git checkout feature/add-login
git push -u origin feature/add-login

git checkout feature/add-auth
git push -u origin feature/add-auth

git checkout feature/add-dashboard
git push -u origin feature/add-dashboard

git checkout feature/update-api
git push -u origin feature/update-api
```

## Step 7: Create Pull Requests on GitHub

1. Go to your repository on GitHub
2. Create 4 Pull Requests:
   - **PR #1**: `feature/add-login` → `main`
   - **PR #2**: `feature/add-auth` → `main`
   - **PR #3**: `feature/add-dashboard` → `main`
   - **PR #4**: `feature/update-api` → `main`

## Step 8: Test MergePilot

In PR #1, comment:
```
/merge-pilot merge 2,3,4
```

This will:
- Detect conflicts between PR #1 and PR #2 (both modify `src/auth.js`)
- Resolve conflicts automatically
- Create integration branch
- Create a new PR with merged code
