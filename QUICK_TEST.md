# Quick Test Guide

## Fastest Way to Test MergePilot

1. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/mergepilot-test-repo.git
   git push -u origin main
   git push -u origin feature/add-login
   git push -u origin feature/add-auth
   git push -u origin feature/add-dashboard
   git push -u origin feature/update-api
   ```

2. **Create 4 Pull Requests:**
   - PR #1: `feature/add-login` → `main`
   - PR #2: `feature/add-auth` → `main`
   - PR #3: `feature/add-dashboard` → `main`
   - PR #4: `feature/update-api` → `main`

3. **Install MergePilot App** on your repository

4. **Test in PR #1:**
   ```
   /merge-pilot merge 2,3,4
   ```

5. **Check Results:**
   - Look for integration branch
   - Check conflict resolution in `src/auth.js`
   - Verify new PR was created

## What to Expect

- ✅ Conflicts detected in `src/auth.js` (PR #1 vs PR #2)
- ✅ AI resolves conflicts automatically
- ✅ Integration branch created
- ✅ New PR with merged code
