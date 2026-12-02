<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

Each uv-managed project uses its own Python environment in a **.venv** folder.
If something breaks, the .venv folder can be deleted and recreated.

The project repository should already be open in VS Code.

## 1. Open a VS Code Terminal

In VS Code, select **Terminal / New Terminal**.
If **Terminal** is not visible, click the three dots (**...**).

Verify that the terminal is open in the project root:

```shell
ls
```

The listing should include files such as pyproject.toml and README.md.

<details markdown>
<summary>If those files are NOT visible</summary>

Verify that the correct project folder is open in VS Code.
The terminal must be in the project root, not the parent Repos folder.

Continue once the expected project files are visible.

</details>

## 2. Create or Update the Project Environment

Run the following commands in the VS Code terminal.
Copy and paste **one command at a time**
and press **Enter** or **Return** after each command.

### Reproduce the Existing Environment

For an existing project with a uv.lock file:

```shell
uv python install
uv sync --locked
uv audit
```

For a uv-managed project without a uv.lock file:

```shell
uv python install
uv sync
uv audit
```

These commands:

1. Install the Python version pinned by the project (see .python-version).
2. Create or update the project .venv and install project dependencies.
3. Audit dependencies for known vulnerabilities and adverse package statuses.

The **--locked** option prevents uv from changing the existing lockfile.

### Intentionally Update Dependencies

When dependency updates are appropriate or required:

```shell
uv self update
uv python install
uv lock --upgrade
uv sync
uv audit
```

These commands:

1. Keep uv updated. If uv was installed with a package manager
   such as Homebrew, update uv using that package manager instead.
2. Install the Python version pinned by the project.
3. Update dependency versions allowed by pyproject.toml
   and record the resolved versions in uv.lock.
4. Create or update the project .venv and install the resolved dependencies.
5. Audit dependencies for known vulnerabilities and adverse package statuses.

<details markdown>
<summary>WHY?</summary>

Keeping tools updated is critical for security.
Each powerful tool may pull in many dependency packages.

When a vulnerability is found in a dependency,
a patched version is usually released quickly.

Professional practice includes both:

- Reproducing known environments using recorded dependency versions.
- Intentionally updating dependencies and verifying that the project still works.

In production, updates may need to be carefully controlled.

</details>

If prompted: "We noticed a new environment has been created.
Do you want to select it for the workspace folder?", click **Yes**.

NOTE: If uv sync completes successfully but reports that it could not hardlink files
and is falling back to copying them, continue.
This is a performance warning, not an installation failure.

## 3. Verify the Environment

Run:

```shell
uv run --locked python --version
uv run --locked python -c "import sys; print(sys.executable)"
```

Verify:

- .venv/ appears in the project root.
- The commands complete without errors.
- The reported Python executable is inside the project's .venv folder.
- On Windows, the interpreter path should end with .venv\Scripts\python.exe.
- On macOS and Linux, it should end with .venv/bin/python.

<details markdown="1">
<summary>If this step fails</summary>

### If uv command not found

- Close and reopen VS Code.
- Verify **uv** was installed during **Workflow A: Set Up Machine**.

### If dependency installation fails

- Review the error messages.
- Delete the **.venv/** folder if the environment needs to be recreated.
- Repeat the applicable environment setup commands.

Do not upgrade dependencies simply to bypass a reproducibility problem.
Determine and document the cause first.

### If Windows "Smart" Application Control error

If Windows reports: **An Application Control policy has blocked this file.**
or reports that **python.exe** was blocked, see:
[Windows: Smart App Control Blocks python.exe](https://denisecase.github.io/pro-analytics-02/help/04-windows-smart-app-control-python/).

This is a Windows security-policy issue that happens on some machines.

</details>

## 4. Align VS Code with the Project Environment

### Ensure VS Code uses the project .venv/

1. Open the Command Palette (menu: **View / Command Palette**).
2. Type and choose: **Python: Select Interpreter**.
3. Choose the interpreter inside the project's .venv folder.

![Choose Python: Select Interpreter](../images/Python-Select-Interpreter.png)

![Choose recommended local .venv](../images/Python-Recommended-Local-Dot-venv.png)

### Reload VS Code

1. Open the Command Palette.
2. Type and choose: **Developer: Reload Window**.

## Verification

- [ ] The project environment exists in .venv/ with the expected Python version.
- [ ] VS Code uses the project's Python environment without warnings.
- [ ] Any dependency or security issues have been reviewed.
