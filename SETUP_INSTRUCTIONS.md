# Setup Instructions for Testing MergePilot

## Step 1: Push Repository to GitHub

1. Create a new repository on GitHub (e.g., `mergepilot-test-repo`)
2. Push all branches to GitHub:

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

## Step 2: Create Pull Requests

1. **PR #1: Add Login Feature**
   - Base: `main`
   - Head: `feature/add-login`
   - Title: "Add login functionality with validation"
   - Description: "Implements login with username/password validation and JWT tokens"

2. **PR #2: Add Authentication System**
   - Base: `main`
   - Head: `feature/add-auth`
   - Title: "Add complete authentication system"
   - Description: "Implements full auth system with registration, login, logout, and sessions"

3. **PR #3: Add Dashboard**
   - Base: `main`
   - Head: `feature/add-dashboard`
   - Title: "Add dashboard with widgets"
   - Description: "Implements dashboard component with widgets and theme support"

4. **PR #4: Update API**
   - Base: `main`
   - Head: `feature/update-api`
   - Title: "Update API with authentication"
   - Description: "Adds authentication middleware and new endpoints"

## Step 3: Install MergePilot GitHub App

1. Go to your GitHub App settings
2. Install the app on your test repository
3. Grant necessary permissions

## Step 4: Test MergePilot Commands

### Test 1: Predict Conflicts
In PR #1, comment:
```
/merge-pilot predict 2,3,4
```
**Expected:** Should predict conflicts between PR #1 and PR #2 (both modify `src/auth.js`)

### Test 2: Compare PRs
In PR #1, comment:
```
/merge-pilot compare 2 3
```
**Expected:** Should show differences between PR #2 and PR #3

### Test 3: Merge Multiple PRs
In PR #1, comment:
```
/merge-pilot merge 2,3,4
```
**Expected:** 
- Should detect conflicts in `src/auth.js` (PR #1 vs PR #2)
- Should detect conflicts in `src/api.js` (PR #2 vs PR #4)
- Should resolve conflicts automatically
- Should create integration branch
- Should create a new PR with merged code

### Test 4: Validate PRs
In PR #1, comment:
```
/merge-pilot validate 2,3,4
```
**Expected:** Should run validation checks on all PRs

### Test 5: Security Scan
In PR #1, comment:
```
/merge-pilot scan 2,3,4
```
**Expected:** Should scan for security vulnerabilities

## Expected Conflicts

### Conflict 1: `src/auth.js`
- **PR #1** adds: `async login()` with validation
- **PR #2** adds: `register()`, `login()`, `logout()`, `isAuthenticated()` with sessions
- **Conflict:** Both modify the `login()` method differently

### Conflict 2: `src/api.js`
- **PR #2** doesn't modify this file
- **PR #4** adds authentication middleware and new endpoints
- **Note:** This might not conflict directly, but tests the merge process

## Verification

After running `/merge-pilot merge`, check:
1. ✅ Integration branch created (e.g., `merge-pilot/merge-1-2-3-4`)
2. ✅ Conflicts resolved in `src/auth.js`
3. ✅ All features from all PRs are present
4. ✅ New PR created for the integration branch
5. ✅ Status checks pass

## Clean Up

After testing, you can:
- Close all PRs
- Delete feature branches
- Delete the test repository
