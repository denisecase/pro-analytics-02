# 🟢 macOS: Install Tools

> Installation instructions for required tools on macOS.

Always follow the vendor-recommended installers.

These tools are essential for professional data analytics.

<details markdown>
<summary>WHY?</summary>

Professional analytics projects depend on local tools for running code,
managing packages, checking quality, and working with GitHub repositories.

Installing the required tools creates a consistent project environment
across machines and operating systems.

Correct tool installation reduces setup errors and makes later
commands predictable.

</details>

## Required Tools

### Step 1. Install Git (Version Control System)

Git is often already installed on macOS.

To check, open **Terminal** and run:

```zsh
git --version
```

If Git is missing, macOS may offer to install the
**command line developer tools**.
Select **Install**; they include Git.
For updates or other options, see:
<https://git-scm.com/>

<details markdown>
<summary>WHY?</summary>

Git **tracks changes** in project files over time.
It records what changed, when it changed, and who made the change.

Git is used with GitHub, but they are different.

- **Git is version control software** that runs on a machine.
- **GitHub is a cloud platform** that stores Git projects online.

</details>

### Step 2. Install Visual Studio Code (Project Editor)

Task 2.1. REQUIRED. Download VS Code and follow all instructions in
**Install VS Code on macOS**:
<https://code.visualstudio.com/docs/setup/mac>.

Task 2.2 REQUIRED. Enable the **code** command in Terminal by following
all instructions to
**Launch VS Code from the command line** at:
<https://code.visualstudio.com/docs/setup/mac#_launch-vs-code-from-the-command-line>.

Task 2.3 OPTIONAL. Follow additional instructions including
**After installation** as desired.

<details markdown>
<summary>WHY?</summary>

Visual Studio Code is a **code editor** used to
open, inspect, edit, and run project files.

It provides an integrated **terminal**,
which allows project commands to be run
from inside the same workspace.

The **code** command makes it possible to
open a project folder in VS Code
directly from the terminal.

</details>

### Step 3. Install uv (Python manager)

Follow the official installation instructions from Astral:
<https://docs.astral.sh/uv/getting-started/installation/>

> Do not install a project Python separately at this step.
> Python will be installed per-project using **uv**.

NOTE: On that page, use the first method, **Standalone installer**.
Copy the command for this system, paste it into a terminal, and press Enter or Return.
**uv self update** keeps **uv** current and works only with that installer.

<details markdown>
<summary>WHY?</summary>

**uv** manages the Python version and project packages used by a project.

Using **uv** helps each project install the correct Python version and
packages from the project configuration in **pyproject.toml**
and keeps project Python **separate**
from any other Python being used on the machine.

If you worked with older Python projects, you might have used **pip** to
manage required packages and **venv** to manage the virtual environment
kept in the local **.venv** folder.

We moved to **uv** because:

- it is fast
- it uses the same commands on Windows, macOS, and Linux
- it creates and updates the local **.venv** project environment
- it can install and manage the Python version for the project
- it reduces the number of separate Python setup tools needed

</details>

## Open a NEW Terminal and Verify

**Close** all open terminal windows, command prompts, or IDEs (like VS Code).
Environment changes may not be available in terminals that are already open.

Open a **brand new terminal** window and run the following commands.

Copy and paste each command, one at a time, and press Enter or Return.

```shell
git --version

code --version

uv --version
```

Each command should display a version number.
If any command fails, revisit the corresponding installer.

---

**Next (required):** [Configure Git](05-configure-git.md).
Git is not ready until a name and email are set.

[◄ Back to 🟢 Workflow A](index.md)
