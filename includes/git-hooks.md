<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

<details markdown>
<summary>WHY?</summary>

Git hooks catch common issues before code is committed and pushed to GitHub.
Once installed, they run the project's automated checks
every time **git commit** is used.

A newly-cloned repository does not include installed hooks,
so install them for each local copy.

</details>

## Step 1. Install the Hooks and Run the Checks

Open a VS Code terminal in the project root folder.
Copy and paste one command at a time, and press **Enter** or **Return** after each:

```shell
# set up git hooks
uvx prek install --force
uvx prek update --freeze --cooldown-days 7

# run git hooks to check all files
git add -A
uvx prek run --all-files

# repeat if changes were made (try the UP ARROW)
git add -A
uvx prek run --all-files
```

If checks automatically modify files,
**re-run** (try hitting the UP ARROW to repeat a recent command).

For more information, see
[Git Hooks: Automated Quality Checks](https://denisecase.github.io/pro-analytics-02/tools/github-and-ci/00-git-hooks/).

## Verification

- [ ] **uvx prek install --force** completes without an error
- [ ] **uvx prek run --all-files** finishes with all checks passing

<details markdown>
<summary>If checks fail</summary>

Failed checks are a normal part of the work, and most can be fixed.

1. Read the message. It often names the file and line.
2. Fix the problem, then run the checks again.
3. If you are still stuck, ask for help.
   Include your operating system, the step you are on,
   the exact error text, a screenshot, and what you have tried.

</details>

<details markdown>
<summary>If Git hooks cannot be installed</summary>

On some restricted machines, Git hooks may not be permitted.

You can continue working without installing the hooks.
Run the configured checks manually when possible:

```shell
git add -A
uvx prek run --all-files
```

If that does not run either, commit and push,
then read the results on the GitHub **Actions** tab
and fix anything reported.

Required project checks must pass before work is considered complete.

</details>
