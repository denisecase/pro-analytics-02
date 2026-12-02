<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

There are required steps where you will save your work to GitHub.

There are three parts to the command:

- git add (add the files to version control, aka "stage" them)
- git commit (with a message) a labeled set of changes
- git push the committed changes to the main branch of the GitHub repository (aka the "origin").

## Git Add-Commit-Push Using a VS Code Terminal

Open a VS Code terminal (PowerShell, zsh, or bash) in the root project folder.
For example, from the VS Code Menu, select Terminal / New Terminal.

**IMPORTANT:** Replace the commit message "your message here"
with a clear description of what you added or changed.
Wrap just the commit message in double quotes.
Run one command at a time, changing the message first.
See: [How to Write a Good Commit Message](https://chris.beams.io/git-commit)

Some tools may modify files,
so we may need to **re-run** **git add** and **git commit**
to ensure everything gets committed successfully before pushing.

```shell
git add -A
git commit -m "your message here"

# repeat if changes were made (try the UP ARROW)
git add -A
git commit -m "your message here"

git push -u origin main
```

NOTE: The `-u` option tells Git to remember `origin main`
as the upstream branch for future commands.
After running the longer `push` command once,
you can use the shorter version:

```shell
git push
```

<details markdown>

<summary>If git hooks modified files or blocks the commit</summary>

A project may use **git hooks**
that run automatically when you run `git commit`.

Case 1. If the hooks **modify files** (for example, formatting),
the commit may stop so you can review the changes.
This is common. Just run the commands again as shown above.

```shell
git add -A
git commit -m "your message here"
```

Case 2. If the checks **report errors**,
read the messages in the terminal, fix the issue, and try again.

Case 3. If you cannot resolve the issue after reviewing the messages,
you can bypass checks for that commit using the `--no-verify` flag.

```shell
git commit -m "your message here" --no-verify
```

**Important:** `--no-verify` bypasses local Git hooks for this commit only.
It does not bypass GitHub Actions, CI, or required security checks.
Those checks still run independently when changes are pushed to GitHub.

</details>
