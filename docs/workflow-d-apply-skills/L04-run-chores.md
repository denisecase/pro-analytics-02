# 🟣 Do Chores

Use the project's configured development tools to format,
check, and test the code:

```shell
# do common chores
uv run ruff check . --fix
uv run ruff format .

uv run ty check
uv run python -m pytest
uv run python -m zensical build
```

- **Ruff:** Formats code and identifies common programming problems.
- **ty:** Checks Python types.
- **pytest:** Runs automated tests, when available.
  Skip the `pytest` command if the project does NOT have a `tests` folder.
- **Zensical:** Builds the documentation site.

Review and address reported issues before continuing.

## Preview Documentation Website Locally (Optional)

For projects using Zensical to build an associated project
documentation site, we can host the documentation locally
so we can preview and debug it.

To start a local version, run:

```shell
uv run python -m zensical serve
```

Open the local URL displayed in the terminal to review the documentation.

Press **Ctrl+C** in the terminal to stop the local server.

---

**Next:** [Git Add-Commit-Push to GitHub](L05-git-add-commit-push.md)

[◄ Back to 🟣 Workflow D](index.md)
