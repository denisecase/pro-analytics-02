<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

Professional practice is to run, check, and test code regularly as changes are made.

## Identify Executable Components

Python projects typically include one (or more) executable components.

Identify all applicable components:

- **Python scripts or modules** - often located in src/
- **Jupyter notebooks** - files with an .ipynb extension
- **Marimo reactive notebooks or apps** - Python files such as app.py
- **Automated tests** - often located in tests/
- **Command-line applications or other entry points**

A project may include several of these components.
Each may have its own execution instructions.

Review the README.md and project documentation before executing code.
Only run code from trusted sources.

Ensure only the **project repository folder** is open in VS Code.

You may already have a VS Code terminal open. If not,
open a VS Code terminal (e.g., using the VS Code menu
**Terminal / New Terminal**).
If **Terminal** is not visible, click the three dots (**...**).

The terminal should open in the root project folder.

## Step 1. Run the Project Code

### Python Scripts and Modules

Find the exact command to run the project in the **project README.md**.
In the VS Code terminal,
copy and paste that command, then hit ENTER or RETURN.

For example:

```shell
uv run python -m datafun.app
```

The package and module names may differ by project.
Use the command provided in your project's README.md.

For more information, see
[Running Python Projects Reliably](../reference/python/running-python.md).

### Jupyter Notebooks

Open each applicable notebook in VS Code.
Select the project's Python environment as the kernel.

Restart the kernel and run all cells in order.
Review the outputs, visualizations, and results.

### Marimo Reactive Notebooks and Apps

Identify each applicable Marimo notebook or app.
For a uv-managed project with a Marimo app named app.py
in the project root, run:

```shell
uv run marimo run app.py
```

Interact with the app and observe how results respond to changes.

### Automated Tests

Run the documented test command, if available.

For uv-managed projects using pytest, run:

```shell
uv run python -m pytest
```

Review the test results.

### Other Executable Components

Follow any additional execution instructions
provided in the project documentation.

## Step 2. Verify the Results

Review what happened when the project ran.

- Check the terminal for errors and expected success messages.
- Review any output files, logs, or visualizations.
- Confirm the results are consistent with the project README.md.
- If visualizations open in separate windows, close them as needed to allow the program to finish.

If the project does not run successfully,
review the error messages and investigate before continuing.

## Verification

- [ ] The project runs without errors.
- [ ] Expected results are produced.
- [ ] You can explain what the results show with your observations, interpretations, and insights.

## Professional Recommendations and Reminders

- Enable **File / Auto Save** in VS Code or save changes regularly.
- Use logging and debugging statements to investigate errors.
- Review results and resolve unexpected errors before committing changes.
