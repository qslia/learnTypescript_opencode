# Troubleshooting: SHA-1 vs SHA-256 Hash Algorithm Mismatch

## Problem Description
When attempting to push a local repository to a GitHub repository, the following error was encountered:
`fatal: the receiving end does not support this repository's hash algorithm`

This occurs because GitHub has migrated to the SHA-256 hashing algorithm for object IDs, while the local repository was initialized using the older SHA-1 algorithm. Since these algorithms are incompatible, Git prevents the push to ensure data integrity.

## Solution Steps

To resolve this, the local repository must be reconstructed using the SHA-256 format.

### 1. Verification
First, confirm that the remote repository indeed uses SHA-256:
```bash
git ls-remote --symref git@github.com:qslia/learnTypescript_opencode.git HEAD
```
*A 64-character hex string indicates SHA-256, while a 40-character string indicates SHA-1.*

### 2. Backup
Before proceeding, back up the current project files to ensure no data is lost during the re-initialization:
```bash
cp -r . /tmp/backup_path
```

### 3. Re-initialize Repository
Delete the existing `.git` directory and re-initialize the repository specifically with the SHA-256 object format:
```bash
rm -rf .git
git init --object-format=sha256
```

### 4. Re-add and Commit
Add the project files back into the new repository structure and create a new initial commit:
```bash
git add .
git commit -m "Initial commit (SHA-256)"
```

### 5. Link and Push
Add the remote origin and push the local branch to the remote. If the remote repository contains files (like a LICENSE or README), use `--allow-unrelated-histories` to merge them:
```bash
git remote add origin https://github.com/qslia/learnTypescript_opencode.git
git fetch origin
git pull origin main --allow-unrelated-histories
git push -u origin master:main
```

## Key Takeaways
- **Compatibility**: SHA-1 and SHA-256 repositories cannot interact directly.
- **Re-initialization**: If you encounter this error, you cannot "convert" an existing `.git` folder; you must delete and recreate it with the correct `--object-format` flag.
- **Git Version**: Ensure you are using a modern version of Git (2.30+ for SHA-256 support).
