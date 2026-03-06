# MergePilot Test Repository

This is a test repository designed to test the MergePilot GitHub App with merge conflicts.

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
cd test-repo
./setup.sh
```

### Option 2: Manual Setup

Follow the instructions in `SETUP_GIT.md`

## 📁 Repository Structure

- **`main` branch**: Base branch with initial code
- **`feature/add-login` branch**: Adds login functionality (conflicts with auth)
- **`feature/add-auth` branch**: Adds authentication system (conflicts with login)
- **`feature/add-dashboard` branch**: Adds dashboard (no conflicts)
- **`feature/update-api` branch**: Updates API endpoints (conflicts with auth)

## 🔀 Expected Conflicts

### Conflict 1: `src/auth.js`
- **PR #1** (`feature/add-login`): Adds `async login()` with validation and JWT tokens
- **PR #2** (`feature/add-auth`): Adds `register()`, `login()`, `logout()`, `isAuthenticated()` with sessions
- **Conflict**: Both modify the `login()` method differently

### Conflict 2: `src/api.js`
- **PR #4** (`feature/update-api`): Adds authentication middleware and new endpoints
- **Note**: This tests the merge process with multiple PRs

## 🧪 How to Test MergePilot

### Step 1: Push to GitHub

```bash
# After running setup.sh, push all branches:
git remote add origin https://github.com/YOUR_USERNAME/mergepilot-test-repo.git
git push -u origin main
git push -u origin feature/add-login
git push -u origin feature/add-auth
git push -u origin feature/add-dashboard
git push -u origin feature/update-api
```

### Step 2: Create Pull Requests

On GitHub, create 4 Pull Requests:
- **PR #1**: `feature/add-login` → `main`
- **PR #2**: `feature/add-auth` → `main`
- **PR #3**: `feature/add-dashboard` → `main`
- **PR #4**: `feature/update-api` → `main`

### Step 3: Install MergePilot

1. Install the MergePilot GitHub App on your repository
2. Grant necessary permissions

### Step 4: Test Commands

In **PR #1**, try these commands:

#### Predict Conflicts
```
/merge-pilot predict 2,3,4
```
**Expected**: Should predict conflicts between PR #1 and PR #2

#### Compare PRs
```
/merge-pilot compare 2 3
```
**Expected**: Should show differences between PR #2 and PR #3

#### Merge Multiple PRs
```
/merge-pilot merge 2,3,4
```
**Expected**: 
- ✅ Detects conflicts in `src/auth.js` (PR #1 vs PR #2)
- ✅ Resolves conflicts automatically using AI
- ✅ Creates integration branch (e.g., `merge-pilot/merge-1-2-3-4`)
- ✅ Creates a new PR with merged code
- ✅ All features from all PRs are present

#### Validate PRs
```
/merge-pilot validate 2,3,4
```
**Expected**: Should run validation checks on all PRs

#### Security Scan
```
/merge-pilot scan 2,3,4
```
**Expected**: Should scan for security vulnerabilities

## 📋 Files

- `src/auth.js` - Authentication logic (base version)
- `src/auth-login-branch.js` - Login branch version (for reference)
- `src/auth-auth-branch.js` - Auth branch version (for reference)
- `src/api.js` - API endpoints (base version)
- `src/api-updated.js` - Updated API version (for reference)
- `src/dashboard.js` - Dashboard component (base version)
- `src/dashboard-enhanced.js` - Enhanced dashboard (for reference)
- `package.json` - Dependencies
- `setup.sh` - Automated setup script
- `SETUP_GIT.md` - Manual setup instructions
- `QUICK_TEST.md` - Quick test guide

## ✅ Verification Checklist

After running `/merge-pilot merge 2,3,4`, verify:

- [ ] Integration branch created (e.g., `merge-pilot/merge-1-2-3-4`)
- [ ] Conflicts detected in `src/auth.js`
- [ ] Conflicts resolved automatically
- [ ] All features from all PRs are present:
  - [ ] Login functionality from PR #1
  - [ ] Registration and sessions from PR #2
  - [ ] Dashboard widgets from PR #3
  - [ ] API authentication from PR #4
- [ ] New PR created for the integration branch
- [ ] Status checks pass
- [ ] Code compiles without errors

## 🧹 Clean Up

After testing:
- Close all PRs
- Delete feature branches
- Delete the test repository (optional)

## 📚 More Information

- See `SETUP_INSTRUCTIONS.md` for detailed setup guide
- See `QUICK_TEST.md` for fastest test path
- See `SETUP_GIT.md` for manual git setup
