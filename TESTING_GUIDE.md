# SEIP Test Repository - Testing Guide

This repository has been created with comprehensive commit history to test the SEIP VSCode extension with the `armyknife-docs` user.

## Repository Statistics

- **Total Commits**: 10
- **Total Files**: 11
- **Lines of Code**: ~165
- **Author**: armyknife-docs (armyknifelabs@outlook.com)
- **Languages**: TypeScript
- **Test Coverage**: Includes unit tests

## Commit History Breakdown

| Type | Count | Description |
|------|-------|-------------|
| feat | 2 | New features (Project model, validators) |
| fix | 2 | Bug fixes (gitignore, validation) |
| docs | 1 | Documentation (CONTRIBUTING.md) |
| test | 1 | Test coverage improvements |
| ci | 1 | GitHub Actions workflow |
| refactor | 0 | Code improvements |
| Initial | 3 | Project setup commits |

## Files Created

### Source Code (src/)
1. `src/models/User.ts` - User model with CRUD operations
2. `src/models/Project.ts` - Project management
3. `src/services/MetricsService.ts` - Metrics tracking service
4. `src/utils/helpers.ts` - Utility functions (debounce, throttle, etc.)
5. `src/utils/validators.ts` - Input validation

### Tests (tests/)
1. `tests/metrics.test.ts` - MetricsService tests
2. `tests/helpers.test.ts` - Helper function tests

### Configuration
1. `package.json` - Project metadata and scripts
2. `tsconfig.json` - TypeScript configuration
3. `.gitignore` - Git ignore rules
4. `.github/workflows/ci.yml` - CI/CD pipeline

### Documentation
1. `README.md` - Project overview
2. `CONTRIBUTING.md` - Contribution guidelines

## Step 1: Push to GitHub

**Prerequisites:**
- GitHub CLI (`gh`) authenticated with `armyknife-docs` account
- OR: Personal Access Token for `armyknife-docs`

### Option A: Using GitHub CLI

```bash
cd /tmp/seip-test-repo

# Authenticate with armyknife-docs account
gh auth login

# Create repository on GitHub
gh repo create armyknife-docs/seip-test-repo --public --source=. --push

# Verify it's online
gh repo view armyknife-docs/seip-test-repo
```

### Option B: Using Git with PAT

```bash
cd /tmp/seip-test-repo

# Add remote (replace TOKEN with actual PAT)
git remote add origin https://TOKEN@github.com/armyknife-docs/seip-test-repo.git

# Push to GitHub
git push -u origin main

# Verify
open https://github.com/armyknife-docs/seip-test-repo
```

### Option C: Manual Creation

1. Go to https://github.com/new
2. Login as `armyknife-docs`
3. Repository name: `seip-test-repo`
4. Make it public
5. DO NOT initialize with README (we already have one)
6. Create repository
7. Follow the "push an existing repository" instructions:

```bash
cd /tmp/seip-test-repo
git remote add origin https://github.com/armyknife-docs/seip-test-repo.git
git branch -M main
git push -u origin main
```

## Step 2: Add Repository to SEIP Backend

Once the repository is on GitHub, you need to track it in the SEIP backend.

### Option A: Via SEIP Dashboard Web UI

1. Go to https://seip.armyknifelabs.com
2. Login as `armyknife-docs`
3. Navigate to "Track Repositories"
4. Add: `armyknife-docs/seip-test-repo`
5. Wait for ingestion to complete

### Option B: Via Backend API (if available)

```bash
# Add to tracked_repos table
curl -X POST https://seip.armyknifelabs.com/api/v1/repos/track \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "armyknife-docs",
    "repo": "seip-test-repo",
    "priority": "high",
    "is_active": true
  }'
```

### Option C: Direct Database Insert

```sql
-- Connect to SEIP PostgreSQL database
INSERT INTO tracked_repos (owner, repo, priority, is_active, job_status)
VALUES ('armyknife-docs', 'seip-test-repo', 'high', true, 'pending');
```

## Step 3: Verify Backend Processing

Wait for the backend workers to process the repository:

### Check Clone Status

```sql
-- Check if repository was cloned
SELECT owner, repo, sync_status, sync_error
FROM cached_repos
WHERE owner = 'armyknife-docs' AND repo = 'seip-test-repo';

-- Expected: sync_status = 'ready'
```

### Check Metrics Ingestion

```sql
-- Check if metrics were generated
SELECT COUNT(*) as metric_count
FROM ai_metrics
WHERE repo_owner = 'armyknife-docs' AND repo_name = 'seip-test-repo';

-- Expected: metric_count > 0
```

### Check Developer Metrics

```sql
-- Check if armyknife-docs user metrics exist
SELECT username, total_commits, productivity_score
FROM developer_metrics
WHERE username = 'armyknife-docs';

-- Expected: total_commits = 10 (from this repo) + any existing
```

## Step 4: Test VSCode Extension

### 4.1: Clone the Test Repository Locally

```bash
cd ~/projects  # Or wherever you keep projects
git clone https://github.com/armyknife-docs/seip-test-repo.git
cd seip-test-repo
```

### 4.2: Open in VSCode

```bash
code .
```

### 4.3: Verify Git Config

```bash
# Should show armyknife-docs
git config user.name
git config user.email
```

If not, set it:
```bash
git config user.name "armyknife-docs"
git config user.email "armyknifelabs@outlook.com"
```

### 4.4: Check Extension Output

1. Open VSCode Output panel: `View` → `Output`
2. Select "SEIP Metrics" from dropdown
3. Look for:

```
[INFO] 🔐 Phase 1: Checking user identity...
[INFO] ✅ User identity resolved: armyknife-docs (armyknifelabs@outlook.com)
[INFO]    Source: git-config
[INFO] ✅ All services initialized
[INFO] Refreshing all metrics...
[INFO] Using identity: armyknife-docs (armyknifelabs@outlook.com) from git-config
[INFO] 📡 Fetching developer metrics for: armyknife-docs
```

### 4.5: Check CodeLens on Files

1. Open any TypeScript file: `src/models/User.ts`
2. Look at the **very top of the file** for CodeLens
3. Should see something like:

```
🟢 SEIP: 85% | 10 commits/30d | Owner: @armyknife-docs | Health: 8.5/10 | Click for details
```

**OR** (if backend hasn't processed yet):

```
🔴 SEIP: 0% | 0 commits/30d | Owner: No owner | Health: 0.0/10 | Click for details
```

### 4.6: Test Commands

Press `Cmd+Shift+P` and try:

1. **SEIP: Show My Metrics**
   - Should show developer dashboard for armyknife-docs
   - Shows total commits, PRs, code reviews

2. **SEIP: Analyze Current File**
   - Analyzes the currently open file
   - Shows file-specific metrics

3. **SEIP: Refresh Metrics**
   - Manually refreshes all metrics
   - Check Output panel for new API calls

## Expected Metrics Data

If backend has processed the repository, you should see:

### Developer Metrics for armyknife-docs
- **Total Commits**: 10 (from this repo)
- **Files Changed**: 11
- **Lines Added**: ~200
- **Commit Types**:
  - feat: 2
  - fix: 2
  - docs: 1
  - test: 1
  - ci: 1
  - chore: 3

### File Metrics (src/models/User.ts)
- **Owner**: armyknife-docs
- **Last Modified**: Recently
- **Commits**: 1-2
- **Lines**: ~50
- **Complexity**: Medium

### Repository Health
- **Overall Score**: 7-9/10 (good test coverage, CI/CD, docs)
- **Test Coverage**: Shows test files exist
- **Documentation**: Has README and CONTRIBUTING
- **CI/CD**: Has GitHub Actions workflow

## Troubleshooting

### Issue: Extension Shows "User identity not found"

**Solution:**
```bash
# Ensure git config is set
git config user.name "armyknife-docs"
git config user.email "armyknifelabs@outlook.com"

# Reload VSCode
# Cmd+Shift+P → "Developer: Reload Window"
```

### Issue: CodeLens Shows "0%, No owner"

**Possible Causes:**
1. ✅ Extension is working correctly
2. ❌ Backend hasn't processed the repository yet
3. ❌ Repository not tracked in SEIP backend

**Check:**
```bash
# See Step 3 above to verify backend processing
```

### Issue: "Cannot refresh metrics: username not found"

**Solution:**
This was the bug we just fixed in v0.2.6! Make sure you have the latest extension:

```bash
code --list-extensions | grep seip
# Should show: armyknifelabs.vscode-seip-extension

# Verify version in Extension panel (should be 0.2.6)
```

## Success Criteria

✅ Repository created with 10 commits from armyknife-docs
✅ Repository pushed to GitHub: `armyknife-docs/seip-test-repo`
✅ Repository tracked in SEIP backend
✅ Backend successfully cloned repository
✅ Backend generated metrics for armyknife-docs user
✅ VSCode extension shows identity as armyknife-docs
✅ CodeLens displays metrics on files
✅ No "username not found" errors

---

**Repository Location**: `/tmp/seip-test-repo`
**GitHub URL** (after push): `https://github.com/armyknife-docs/seip-test-repo`
**SEIP Extension Version**: 0.2.6
**Test User**: armyknife-docs
