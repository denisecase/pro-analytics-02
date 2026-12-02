# 🟢 Create a Place for all Projects (Repos/)

Create one **Repos** folder to hold all project folders.

## Important

- **Capitalization matters.**
  All instructions use a capitalized Repos.
  **repos** and **Repos** are different folders.

- **Do NOT use a synced location.**
  Desktop and Documents are often synced by OneDrive or iCloud.
  Project folders include a large **.venv**,
  and syncing it causes slowdowns and file errors.
  Pushing work to GitHub provides the backup.

<details markdown>
<summary>WHY?</summary>

One predictable location makes instructions and troubleshooting easier.

A **.venv** can hold thousands of files and hundreds of MB.
See [Disk Space](../reference/python/disk-space.md) to reclaim space.

</details>

## Windows (PowerShell)

Open a new **PowerShell** terminal on your machine and run
the following commands.
Copy and paste each command one at a time and hit Enter or Return after each:

```powershell
mkdir C:\Repos
cd C:\Repos
pwd
```

If the folder already exists, **mkdir** reports it. That's fine.

## Mac or Linux

Open a new terminal and run the following commands.
Copy and paste each command one at a time and hit Enter or Return after each:

```shell
mkdir -p ~/Repos
cd ~/Repos
pwd
```

## Verify

The path shown ends in **Repos**, with no OneDrive or iCloud folder in it.

Once verified, this folder is ready to hold your GitHub project repositories.

## Optional: Organize

Subfolders by course or related projects are fine,
such as **Repos/datafun**, **Repos/cintel**,
or **Repos/streaming**.
Clone a project into the Repos directory that fits.

---

**Next:** [View File Extensions and Hidden Files](03-view-hidden-files-and-extensions.md)

[◄ Back to 🟢 Workflow A](index.md)
