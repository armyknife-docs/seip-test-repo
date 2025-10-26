# 🚀 SEIP Test Repository - Setup Guide

This repository has been created locally with 10 commits from `armyknife-docs` to test the SEIP VSCode extension.

## Quick Stats
- **Commits:** 10
- **Files:** 11 TypeScript files
- **Lines:** ~165 lines of code
- **Author:** armyknife-docs (armyknifelabs@outlook.com)

---

## ⚡ Option 1: Automated Setup (Recommended)

### Using GitHub CLI

```bash
# Run the master script
/tmp/setup-seip-test-repo.sh
```

This will:
1. Check GitHub CLI installation
2. Authenticate as armyknife-docs
3. Create repository on GitHub
4. Push all commits
5. Create 5 issues
6. Create 2 pull requests

**Requirements:**
- GitHub CLI installed (`gh`)
- Access to armyknife-docs account

---

## ⚡ Option 2: Using GitHub API

If you have a GitHub Personal Access Token for armyknife-docs:

```bash
# Set your token
export GITHUB_TOKEN_ARMYKNIFE_DOCS='ghp_your_token_here'

# Run API script
/tmp/create-repo-api.sh

# Then seed with issues/PRs
/tmp/seed-metrics-data.sh
```

**Get Token:**
1. Go to https://github.com/settings/tokens
2. Login as armyknife-docs
3. Generate new token (classic)
4. Scopes: `repo`, `workflow`
5. Copy token

---

## ⚡ Option 3: Manual Setup

### Step 1: Create Repository on GitHub

Go to https://github.com/new (logged in as armyknife-docs):
- **Owner:** armyknife-docs
- **Repository name:** seip-test-repo
- **Description:** Test repository for SEIP VSCode extension
- **Public:** Yes
- **DO NOT initialize** with README, .gitignore, or license
- Click "Create repository"

### Step 2: Push Commits

```bash
cd /tmp/seip-test-repo

# Add remote
git remote add origin https://github.com/armyknife-docs/seip-test-repo.git

# Push
git push -u origin main
```

If you need authentication, use a Personal Access Token:
```bash
git remote set-url origin https://TOKEN@github.com/armyknife-docs/seip-test-repo.git
git push -u origin main
```

### Step 3: Create Issues (Optional)

Manually create these issues on GitHub:

1. **Add authentication system** (label: enhancement)
2. **Fix memory leak in MetricsService** (label: bug, critical)
3. **Improve test coverage** (label: testing)
4. **Update documentation** (label: docs)
5. **Performance optimization** (label: performance)

### Step 4: Create Pull Requests (Optional)

Create branches and PRs:

```bash
# Feature branch
git checkout -b feature/add-caching
# (Add CacheService.ts - see script for content)
git push -u origin feature/add-caching
# Create PR on GitHub

# Bugfix branch
git checkout main
git checkout -b bugfix/memory-leak
# (Add dispose() method - see script for content)
git push -u origin bugfix/memory-leak
# Create PR on GitHub
```

---

## ✅ Verify Repository on GitHub

Visit: https://github.com/armyknife-docs/seip-test-repo

You should see:
- ✅ 10 commits in history
- ✅ 11 files (src/, tests/, .github/, configs)
- ✅ README, CONTRIBUTING, package.json, tsconfig.json
- ✅ GitHub Actions workflow (.github/workflows/ci.yml)
- ✅ Issues (if created)
- ✅ Pull requests (if created)

---

## 🔗 Add to SEIP Backend

Once on GitHub, track it in your SEIP backend:

### Via PostgreSQL
```sql
INSERT INTO tracked_repos (owner, repo, priority, is_active, job_status)
VALUES ('armyknife-docs', 'seip-test-repo', 'high', true, 'pending');
```

### Via SEIP Dashboard
1. Go to https://seip.armyknifelabs.com
2. Login as armyknife-docs
3. Add repository: armyknife-docs/seip-test-repo

---

## 🧪 Test in VSCode

```bash
# Clone repository
cd ~/projects
git clone https://github.com/armyknife-docs/seip-test-repo.git
cd seip-test-repo

# Open in VSCode
code .
```

Check Output panel: `View → Output → "SEIP Metrics"`

Expected:
```
[INFO] ✅ User identity resolved: armyknife-docs (armyknifelabs@outlook.com)
[INFO] 📡 Fetching developer metrics for: armyknife-docs
```

---

## 📋 Available Scripts

All scripts are in `/tmp/`:

- **`setup-seip-test-repo.sh`** - Master script (GitHub CLI)
- **`create-repo-api.sh`** - API-based creation
- **`seed-metrics-data.sh`** - Add issues and PRs
- **`create-gh-repo.sh`** - Just create repo (GitHub CLI)

---

## 📚 More Information

See project documentation:
- `GITHUB_REPO_SETUP_INSTRUCTIONS.md` - Complete setup guide
- `TESTING_GUIDE.md` - Extension testing guide
- `FINAL_SUMMARY.md` - Complete project summary

---

**Choose your preferred method and get started!** 🚀
