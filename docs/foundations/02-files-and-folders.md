# Files and Folders

<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

> Understand how computers organize files and folders
> and how to locate project files.

## Organizing Information

Computers organize information into files and folders.

- A **file** contains information, such as text, code, data, or an image.
- A **folder** (also called a directory) can contain files and other folders.
- A **path** is the address of a file or folder.

Folders within folders form a **hierarchy**,
sometimes called a directory tree.

For example, multiple projects might be organized like this:

```text
Repos/
├── project-01-foundations/
│   ├── data/
│   ├── docs/
│   ├── src/
│   ├── pyproject.toml
│   └── README.md
└── project-02-data/
    ├── data/
    ├── docs/
    ├── src/
    ├── pyproject.toml
    └── README.md
```

Each project has its own folder containing its files and subfolders.
The top-level folder of each project is called the **project root**.

Folders are often described like a family.
**Repos** is the **parent** of both project folders,
each project folder is a **child** of Repos,
and the two project folders are **siblings**.

```mermaid
flowchart TD
    A["Repos (parent)"] --> B["project-01-foundations (child)"]
    A --> C["project-02-data (child)"]
```

## Viewing Files and Folders

Each operating system provides a graphical tool for exploring files and folders:

- Windows: **File Explorer**
- macOS: **Finder**
- Linux: **Files** or another file manager

Open the file manager to explore the machine.
Notice how to open a folder, view its contents,
and move back to its parent folder.

## File Names and Extensions

A file **extension** is the ending of a file name, such as .csv,
that typically indicates the type of information in the file.

Common extensions in analytics projects include:

| Extension | File Type              |
| --------- | ---------------------- |
| .py       | Python code            |
| .ipynb    | Jupyter notebook       |
| .csv      | Comma-separated data   |
| .json     | Structured data        |
| .md       | Markdown documentation |
| .toml     | Configuration          |
| .png      | Image                  |

Some operating systems hide file extensions by default.
Professional project work requires complete file names to be visible.

## Local and Cloud Storage

Files can be stored locally on a computer,
remotely on another computer, or in both locations.

Some services automatically synchronize local files
with cloud storage, including:

- OneDrive
- iCloud Drive
- Google Drive
- Dropbox

Professional projects should be kept outside locations
that automatically synchronize with these services.
There are better ways to manage evolving projects.

<details markdown>
<summary>WHY?</summary>

Python projects can contain thousands of downloaded software files.
Automatic cloud synchronization can consume considerable computing resources
and interfere with development tools.

Git and GitHub offer a better way to manage professional projects.

</details>

## Working with Files

Files and folders may be accessed in different ways:

- A graphical file manager.
- A terminal.

They work with the same underlying file system.

## Verification

- [ ] Explore files and folders using a file manager.
- [ ] Recognize common file extensions.
- [ ] Understand that a path is the address of a file or folder.

---

**Next:** [Working with Terminals](03-terminals.md)

[◄ Back to Applied Computing Foundations](index.md)
