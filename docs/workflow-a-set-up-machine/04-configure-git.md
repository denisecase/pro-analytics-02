# 🟢 Configure Git

Set the name and email that Git records with each commit.
Use GitHub's **noreply** address so a personal email is not published.

<details markdown>
<summary>WHY?</summary>

Git records a name and email with each saved project change.
This information helps identify who made each change in a project history.

In a public repository, anyone can see it.
GitHub's noreply address connects commits to a GitHub account
without revealing a personal email.

</details>

## 1. Get the Private Email Address from GitHub

1. Sign in to <https://github.com/>.
2. Click the profile picture, then **Settings**.
3. Select **Emails**.
4. Turn on **Keep my email addresses private**.
5. Turn on **Block command line pushes that expose my email**.
6. Copy the address ending in **users.noreply.github.com**.
   It is shown near the **Keep my email addresses private** setting.

<details markdown class="show-me" open>
<summary>Show me</summary>

![noreply email](images/configure-git-with-noreply-email.png)

</details>

## 2. Open a NEW VS Code Terminal

Open VS Code. From the menu, select **Terminal / New Terminal**.
If **Terminal** is not visible, click the three dots (**...**).

- **Windows:** use **PowerShell** or **pwsh**, not Command Prompt.
- **Mac/Linux:** use the default terminal (typically **zsh** or **bash**).

<details markdown>
<summary>WHY?</summary>

Opening a new terminal ensures the terminal knows about recently installed Git.

</details>

## 3. Run the Two Git Configuration Commands

> NOTE: The **name** (or alias) will be publicly associated with your contributions on GitHub.
> Since GitHub is part of my professional portfolio, I use "Denise Case".
> If anonymity is required (or preferred), choose differently.
> You are never required to use your real name.

Type each command and press ENTER or RETURN.
**Important**:

- Replace **Your Name** with a name or alias. Keep the quotes.
- Replace the whole example address, **ID+USERNAME@users.noreply.github.com**,
  with the address copied from GitHub. Keep the quotes.

<!-- markdownlint-disable MD034 -->

```shell
git config --global user.name "Your Name"
git config --global user.email "ID+USERNAME@users.noreply.github.com"
```

<!-- markdownlint-enable MD034 -->

<details markdown class="show-me" open>
<summary>Show me</summary>

![Example: configure git on Windows](images/configure_git.png)

</details>

## 4. Verify Git Configuration

In the same terminal, copy and paste each command, one at a time.

```shell
git config --global user.name
git config --global user.email
```

The first should show the chosen name.
The second should show an address ending in **users.noreply.github.com**.
If not, repeat step 3.

<details markdown class="show-me" open>
<summary>Show me</summary>

![Example: verify git on Windows](images/verify_git.png)

</details>

<details markdown>
<summary>Push rejected for exposing a private email?</summary>

A commit made before this setup may still carry the old email.
After completing step 3, update the most recent commit, then push again:

```shell
git commit --amend --reset-author --no-edit
```

This fixes only the most recent commit.

</details>

---

**Next:** [Create the Repos Folder](05-create-repos-folder.md)

[◄ Back to 🟢 Workflow A](index.md)
