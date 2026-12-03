# 🟣 Run and Verify the Modification

> Run the modified project and compare the results to the baseline.

## Step 1. Run the Project

Run the project the same way as before.

## Step 2. Compare to the Baseline

Compare the new output to the baseline saved before the change.

- **Output differs as predicted:** the modification worked.
- **No difference:** the change may not affect the results,
  or it may not have been applied.
  Confirm the file was saved and the setting is actually used.
- **Output differs from the prediction:** investigate before continuing.
  An unexpected result is useful information. Note what it shows.
- **An error appears:** read the error message starting from the last lines.
  They name the failing file and line.

## Step 3. Fix Any Issues

If the project has any errors, use all your resources to try to resolve them,
including posting in the discussion forum.
Link to the instructions you are following,
tell us the step you are on,
paste any error messages (we may need to copy the text),
tell us your operating system, and
provide a screenshot (this can help a lot).

## Step 4. Record the Observed Effect

When your modification experiment succeeds, add to your notes:

- what you observed
- whether it matched the prediction
- anything unexpected or any issues encountered and how you resolved them

## Step 5. Run, Check, and Save

--8<-- "run-check.md"

Save your work to GitHub, changing the words in <angle brackets>:

```shell
git add -A
git commit -m "Technical modification: <what changed>"
git push -u origin main
```

## Verification

- [ ] The modified project runs without errors.
- [ ] The new output was compared to the baseline.
- [ ] The observed effect and its match to the prediction are recorded.

---

**Next:** [Apply the Example to a Different Problem](03a-apply-example-skills.md)

[◄ Back to 🟣 Workflow D](index.md)
