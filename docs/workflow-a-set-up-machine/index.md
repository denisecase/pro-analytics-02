# 🟢 Workflow A: Set Up Machine (Once per machine)

<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

> Set up a machine for professional Python projects.
> Do this just once per machine (and periodically to update tools).

<details markdown>
<summary>WHY?</summary>

Professional Python projects depend on several tools working together:

- GitHub stores projects,
- Git tracks changes,
- **uv** installs and manages Python and runs project code and tools,
- Visual Studio Code provides the coding workspace, and
- local folders keep work organized.

Careful setup reduces errors later.

Project problems are easier to solve when the
machine, tools, folders, and Git identity have been configured correctly.

For best results, **complete each step carefully** and
**ensure everything works** as expected before continuing.

</details>

!!! prerequisite "⚠️ New to Terminals, Git, or Repositories?"

    This guide assumes you can open a terminal and run a command.
    If that is new to you (it often is), start with
    [**Applied Computing Foundations**](https://denisecase.github.io/applied-computing-foundations/),
    a short prerequisite.

---

## Steps

1. [Create GitHub Account](01-create-github-account.md)
2. [View File Extensions and Hidden Files and Folders](02-view-hidden-files-and-extensions.md)
3. Install Tools (Git, VS Code, uv):
   [Linux/WSL](03a-linux-install-tools.md) OR
   [macOS](03b-mac-install-tools.md) OR
   [Windows](03c-windows-install-tools.md)
4. [Configure Git with name and email](04-configure-git.md)
5. [Create **Repos** Folder (for GitHub projects)](05-create-repos-folder.md)

Note: Your Repos folder must be in a non-cloud-synced location.
For best results, follow instructions carefully.

---

## Success

This workflow is complete when each step above is verified:

1. A GitHub account exists.
2. File extensions and hidden files are visible.
3. Each required tool reports a version.
4. Git reports the configured name and email.
5. A terminal opens in the non-cloud synced **Repos** folder.

<!-- markdownlint-disable MD013 -->

<iframe
width="100%"
style="aspect-ratio: 16 / 9; max-width: 800px; border: 0;"
src="https://www.youtube-nocookie.com/embed/mAXZbNQUvZM?si=kXwcemMDwIWeWHPU"
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
referrerpolicy="strict-origin-when-cross-origin"
allowfullscreen
loading="lazy"></iframe>

<!-- markdownlint-enable MD013 -->

---

[◄ Back to 🏠 Guide Home](../index.md)
