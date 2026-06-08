**Project README**

**Overview**
- **Description:** A small Node.js script that organizes files in the current directory by file extension. The script in [index.js](index.js) moves each file into a folder named after its extension (for example, `image.jpg` → `jpg/image.jpg`).

**Prerequisites**
- **Node:** Requires Node.js with ES module support (Node 16+ recommended).
- **Project type:** Either run with a `package.json` containing `"type": "module"` or use appropriate Node flags to enable ESM.

**Usage**
- **Run in the directory you want to organize:**

```
node index.js
```

- **What it does:**
  - Skips files without an extension and files ending in `.js` or `.json`.
  - For each other file, extracts the extension (without the leading dot), creates a folder named after that extension if needed, and moves the file into it.

**Behavior details**
- **Extension → folder name:** `.png` → `png`.
- **Safe checks:** The script verifies whether the destination exists and is a directory before moving.
- **Logs:** The script prints actions to the console (created folders, moved files, warnings).

**Caveats & Safety**
- The script moves files in-place. Back up important files before running.
- Running it in the wrong directory can relocate many files; prefer testing in a copy or add a dry-run before executing.

**Example**
- Start with files: `photo.jpg`, `notes.pdf`, `script.js` → after running, you'll have folders: `jpg/photo.jpg`, `pdf/notes.pdf`. `script.js` is ignored.

**Next steps (optional)**
- Add a `--dry-run` flag to preview moves without changing files.
- Add a CLI option to target a specific directory.

**Location**
- Script: [index.js](index.js)
