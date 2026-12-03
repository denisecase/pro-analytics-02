# Help Windows Application Control Error 4551

<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

## Issue

On some Windows 11 machines, setup commands such as **uv sync**
or **uv run** may stop with a message like:

```text
An Application Control policy has blocked this file. (os error 4551)
```

This means Windows blocked a file from running.

> When the blocked file is the **copy of Python installed by uv**,
> reinstalling may fix it.

## Try This First: Reinstall Python with uv

Open a VS Code terminal (PowerShell) in the project root folder.
Copy and paste **one command at a time** and press **Enter** after each.

These commands use Python **3.14**.
If the project's **.python-version** file shows a different number,
use that number instead.

```powershell
uv self update
uv python uninstall 3.14
uv python install 3.14
if (Test-Path .venv) { Remove-Item -Recurse -Force .venv }
uv lock --upgrade
uv sync
uv run python --version
uv run python -c "import sys; print(sys.executable)"
```

These commands update **uv**, replace its copy of Python,
and rebuild the project's **.venv** folder.

NOTE: Other projects on the machine may use the same copy of Python.
If one stops working, delete its **.venv** folder and run **uv sync** in that project.

## Verification

- [ ] The commands finish without error 4551.
- [ ] The last command shows a path inside the project's **.venv** folder.
- [ ] The project runs using the command in its **README.md**.

## If Windows Still Blocks Python

Follow
[Windows Smart App Control Blocks python.exe](windows-smart-app-control-python.md)
to install Python from Python.org and use it for the project.

On a computer managed by an organization,
help from its technology support team may be needed.

---

[◄ Back to 🏠 Guide Home](https://denisecase.github.io/pro-analytics-02/)
