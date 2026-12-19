# Development Log: Challenges & Solutions

This document summarizes the technical hurdles encountered during the development of this project and the specific steps taken to resolve them.

## 1. Git Management: Tracking vs. Local Files
**Challenge:** A `.js` file was already committed to the repository, but the goal was to exclude all `.js` files from Git tracking while keeping them on the local machine. Simply adding it to `.gitignore` was insufficient because Git was already tracking it.

**Solution:**
- Used `git rm --cached <file>` to remove the file from the Git index (the "staging area").
- This "untracks" the file without deleting it from the physical hard drive.
- Verified the fix by confirming the file remained in the directory but was no longer listed in `git status`.

## 2. Shell Parsing & TypeScript Flags
**Challenge:** Attempting to compile TypeScript via the CLI using `npx tsc ... --lib dom,es2015` failed. 
- **Reason:** The shell (PowerShell) interpreted the comma as a separator for multiple arguments rather than a single string for the `--lib` option.
- **Attempted Fix:** Tried wrapping the argument in quotes, but then encountered issues with the `outFile` option being deprecated/removed in the specific `npx` context used.

**Solution:**
- **Configuration over CLI**: Instead of passing complex, error-prone flags via the command line, I created a `tsconfig.json` file.
- This is the standard industry practice. It allows for a clean, declarative configuration of `target`, `lib` (including `dom` for browser support), and `strict` mode.
- **Result**: The compilation became stable and reproducible with a simple `npx tsc` command.

## 3. TypeScript Environment & DOM Access
**Challenge:** TypeScript usually runs in a Node.js environment, which doesn't have access to the `document` or `window` objects (DOM).

**Solution:**
- Included `dom` in the `lib` array within `tsconfig.json`. This tells the TypeScript compiler to permit the use of standard browser APIs while still providing type checking for them.
- This allowed the `TaskManager` class to safely interact with HTML elements without the compiler throwing errors for "undefined" variables.

## 4. Execution Environment (Windows)
**Challenge:** Running `.ps1` scripts on Windows often faces "Execution Policy" restrictions.

**Solution:**
- Provided the `npx tsx` command as a fallback. `tsx` is an excellent tool for learning because it handles the TypeScript-to-JavaScript conversion in-memory, allowing you to run `.ts` files directly in the terminal without manual compilation steps.
