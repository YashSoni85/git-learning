# Git Advanced Demo: cheat sheet

Tip: `git config alias.lg "log --oneline --graph --decorate --all"` then run `git lg` after each step.

| # | Story | Commands |
|---|-------|----------|
| 1 | Stash half-done work | edit a file, `git stash -u`, `git stash list`, `git stash pop` |
| 2 | Stage part of a file | edit README in 2 places, `git add -p` |
| 3 | Fix last commit | `git commit --amend -m "new message"` |
| 4 | Clean messy history | `git switch feature/messy` then `git rebase -i main` (squash 5 commits into 1) |
| 5 | Cherry-pick one commit | `git switch main` then `git log feature/profile --oneline` then `git cherry-pick <hash of the "sanitize" commit>` |
| 6 | Undo a pushed commit | `git revert HEAD` |
| 7 | reset: soft / mixed / hard | `git reset --soft HEAD~1`, `git reset HEAD~1`, `git reset --hard HEAD~1` |
| 8 | Recover "lost" commit | `git reflog` then `git reset --hard HEAD@{1}` |
| 9 | Find the bug commit | see bisect below |
| 10 | Two branches at once | `git worktree add ../hotfix feature/profile`, `git worktree remove ../hotfix` |
| 11 | Who changed this? | `git blame cart.js`, `git log -S "percent / 100" --oneline` |
| 12 | Merge conflict | `git merge feature/conflict-a` then `git merge feature/conflict-b` (conflict!), fix `config.json`, `git add`, `git commit` |
| 13 | Rebase vs merge | `git switch feature/profile` then `git rebase main` vs `git merge main` |
| 14 | Tags | `git tag`, `git show v1.0` |

## Bisect (tests pass early, fail now)
```
node test.js                 # fails on main
git bisect start
git bisect bad               # current commit is broken
git bisect good v1.0         # v1.0 tag was fine
git bisect run node test.js  # automatic! it names the culprit
git bisect reset
```
Culprit: "refactor: tidy total calculation" (percent divided twice).
