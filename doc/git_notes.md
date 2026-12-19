# How to Remove Committed Files from Git Tracking

If you have already committed a file (e.g., a `.js` file) but want to stop Git from tracking it while keeping the file on your local machine, follow these steps.

### Steps Performed:

1. **Identify tracked `.js` files:**
   ```bash
   git ls-files *.js
   ```
   *   **Explanation:** This command lists all files currently being tracked by Git that end with the `.js` extension. It helps you identify exactly which files need to be removed from the index.

2. **Remove the file from the Git index (cached):**
   ```bash
   git rm --cached basic_types.js
   ```
   *   **Explanation:** The `--cached` flag is crucial here. It tells Git to remove the file from the "index" (the staging area/tracking list) but **not** to delete the physical file from your hard drive. This is perfect for files you want to keep locally but ignore in the repository.

3. **Commit the change:**
   ```bash
   git commit -m "Remove .js files from git tracking"
   ```
   *   **Explanation:** This records the removal of the file from the Git repository's current snapshot. After this commit, the file is no longer tracked by Git.

### Summary of Files
- **`.gitignore`**: Ensure `*.js` is added here so that Git doesn't try to track these files again in the future.
- **Local Files**: The `.js` file remains in your directory for local use.
