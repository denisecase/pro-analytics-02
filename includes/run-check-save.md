Run the project using the command(s) in your project README.md.

Then run these in the VS Code terminal, one at a time:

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

# do chores
uv run ruff check . --fix
uv run ruff format .

uv run ty check
uv run python -m pytest
uv run python -m zensical build

# save work
git add -A
git commit -m "Baseline: project runs like example"
git push -u origin main
```

A commit can still stop on a real error.
Read error messages carefully and use all resources available
to address them.

Skip **pytest** if there is no tests folder.
