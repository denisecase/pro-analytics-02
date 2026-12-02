<!-- On a page that could be read aloud,
use two asterisks instead of backticks
for code. -->

## 1. Copy the Web Address (URL) of the GitHub Repository

In your browser, view the main page of the GitHub repository.
You should see the account name and the repository name in the browser address bar.

For example, the URL to this repository (in my account) is:
<https://github.com/denisecase/pro-analytics-02>

Verify that you are working with the intended GitHub repository.

Click in the browser address bar.
Use **CTRL a** to select all and **CTRL c** to copy the URL to your clipboard.
On Mac, use **CMD a** and **CMD c**.

## 2. Clone the Repository to Your Repos Folder

Clone the repository into your **Repos** folder.

You should have already
[Created a Place for All Projects (Repos/)](../workflow-a-set-up-machine/02-create-repos-folder.md).

### 2.1. Open a Machine Terminal

- On Mac/Linux, use the default **Terminal** (zsh or bash).
- On Windows, use **PowerShell** or **PowerShell Core**.
  Do NOT use the older Command Prompt.

### 2.2. Change to Your Repos Folder

On Windows:

```powershell
cd C:\Repos

pwd
```

On Mac/Linux:

```shell
cd ~/Repos

pwd
```

Verify that the terminal shows your **Repos** folder as the current location.

### 2.3. Clone the Repository

In the terminal:

1. Type **git clone**
2. Press the **space bar once**.
3. Paste the repository URL: **CTRL v** (Windows), **CMD v** (Mac), or **CTRL SHIFT v** (Linux).
4. Press **Enter** (or **Return**) to run the command.

Git creates a new folder inside **Repos** with the name of the repository.

## Verification

- [ ] The project folder appears inside **Repos**.
- [ ] The terminal shows no errors.
