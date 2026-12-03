# Git and GitHub

<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

## Git and GitHub

Projects change over time.
**Git** and **GitHub** help record project changes and keep work in sync,
whether that work is done on one machine, on several machines,
or spread across a multi-developer project.

- **Git** is software that records the history of a project,
  including changes over time.
  Git is installed locally on a machine.

- **GitHub** is a website that stores a copy of a project online.
  It is used for saving, sharing, and collaborating on projects.

More than 200 million developers use GitHub,
which hosts over a billion repositories and copies of repositories.
Other popular websites that work with Git include
**GitLab** and **Bitbucket**.

## Repositories

A repository, often called a **repo**, is a project folder tracked by Git.

Typically, every project lives in its own repository folder.
Many repos can be stored in a single folder, such as one named **Repos**.

This folder **must NOT automatically sync contents to the cloud**.
Git projects can get very large (often with lots of downloaded free code) and
automatic syncing would be very bad for the machine.

## Local and Remote

With Git, there are at least two copies of a project:

- The **local** copy is on the machine.
- The **remote** copy is on GitHub.

A few simple Git commands keep those copies in sync:

- **git clone** - makes the first local copy of a GitHub repository
- **git add** - chooses which changes Git will save next
- **git commit** - saves a set of changes with a message describing them
- **git push** - sends saved changes up to GitHub
- **git pull** - brings new changes down from GitHub

Use **git clone** once to get a project repo onto a local machine.
After that, a common workflow is:

1. **git pull** down any changes from GitHub.
2. Make changes.
3. **git add, commit, push** changes back up to GitHub.

Git experience can be challenging, but is quite useful.
Comfort grows naturally with repetition.

---

**Next:** [Concepts](05-foundations-glossary.md)

[◄ Back to Applied Computing Foundations](index.md)
