# Git Advanced: Run Sheet (કોપી-પેસ્ટ માટે)

બધા કમાન્ડ **PowerShell** માટે છે. દરેક કમાન્ડ એક પછી એક ચલાવો, અને દરેક પછી `git lg` કે `git status` બતાવો.

**ટોટલ સમય: ~40 મિનિટ**

| # | વિષય | સમય |
|---|------|------|
| 0 | સેટઅપ (પ્રેઝન્ટેશન પહેલાં) | - |
| 1 | પરિચય + Git નું મોડેલ | 4 મિનિટ |
| 2 | stash | 3 મિનિટ |
| 3 | add -p + amend | 4 મિનિટ |
| 4 | rebase -i | 5 મિનિટ |
| 5 | cherry-pick | 3 મિનિટ |
| 6 | revert vs reset | 4 મિનિટ |
| 7 | reflog | 4 મિનિટ |
| 8 | bisect | 5 મિનિટ |
| 9 | merge conflict + merge vs rebase | 5 મિનિટ |
| 10 | સમાપન | 3 મિનિટ |
| + | બોનસ: blame, log -S, worktree | સમય બચે તો |

---

## 0. સેટઅપ (પ્રેઝન્ટેશન પહેલાં 10 મિનિટ)

```powershell
git clone https://github.com/YashSoni85/git-learning.git
cd git-learning
git config alias.lg "log --oneline --graph --decorate --all"
git config core.editor notepad
git branch feature/conflict-a origin/feature/conflict-a
git branch feature/conflict-b origin/feature/conflict-b
git branch feature/messy origin/feature/messy
git branch feature/profile origin/feature/profile
git switch -c practice
git branch
```

- `git branch` માં 6 બ્રાન્ચ દેખાવી જોઈએ: main, practice અને 4 feature બ્રાન્ચ.
- ટર્મિનલનો ફોન્ટ મોટો કરો (`Ctrl +`).
- **કશું push નહીં કરવાનું.**
- **ફરી શરૂ કરવું હોય** તો આખો ફોલ્ડર ડિલીટ કરો અને ઉપરનું સેટઅપ ફરી ચલાવો.

---

## 1. પરિચય + Git નું મોડેલ (4 મિનિટ)

**શું બોલવું:**
- "Git માં ત્રણ જગ્યા હોય છે: working directory, staging અને commits."
- "Commit એટલે કોડનો એક snapshot. બ્રાન્ચ એટલે ફક્ત એક commit તરફ ઇશારો કરતું pointer."
- "આજે 8 સમસ્યાઓ જોઈશું જે રોજ કામમાં આવે છે."

```powershell
git status
git lg
```

---

## 2. stash: અધૂરું કામ સાચવવું (3 મિનિટ)

**શું બોલવું:** "હું કામ કરતો હતો, અને અચાનક બીજી બ્રાન્ચ પર જવું પડ્યું. પણ અધૂરું કામ commit કરવું નથી."

```powershell
Add-Content cart.js "// draft"
git status
git stash push -m "draft work"
git status
git switch feature/profile
git switch practice
git stash list
git stash pop
git restore cart.js
```

- છેલ્લું `git restore cart.js` ફક્ત ડેમોનો ફેરફાર કાઢી નાખે છે.

---

## 3. add -p અને amend (4 મિનિટ)

**શું બોલવું:** "ફાઇલમાં બે અલગ ફેરફાર છે. બંને અલગ commits માં જવા જોઈએ."

**પહેલાં હાથે:** `notepad README.md` ખોલો. સૌથી ઉપર `Intro line` લખો, સૌથી નીચે `Footer line` લખો, save કરો.

```powershell
git add -p
```
- પહેલા ટુકડા પર `y` દબાવો, બીજા પર `n` દબાવો.

```powershell
git commit -m "docs: add top line"
git status
git commit --amend -m "docs: add intro line"
git lg
git restore README.md
```

- `--amend` થી છેલ્લો commit સુધર્યો, નવો commit નથી બન્યો.
- છેલ્લું `git restore README.md` બચેલો `Footer line` નો ફેરફાર કાઢી નાખે છે.

---

## 4. rebase -i: ગંદો ઇતિહાસ સાફ કરવો (5 મિનિટ)

**શું બોલવું:** "આ બ્રાન્ચમાં `wip`, `fix typo`, `fix again` જેવા 5 ગંદા commits છે. રિવ્યૂ માટે એક સાફ commit જોઈએ."

```powershell
git switch feature/messy
git lg
git rebase -i main
```

- Notepad ખુલશે. **પહેલી** લાઈન `pick` રહેવા દો. **બાકીની 4** લાઈનમાં `pick` ની જગ્યાએ `fixup` લખો.
- Save કરીને Notepad બંધ કરો.
- (વૈકલ્પિક) પહેલી લાઈન પર `reword` લખો, તો નવો મેસેજ લખવાનું કહેશે: `feat: add greet function`

```powershell
git lg
git switch practice
```

- 5 commits નો 1 થઈ ગયો.

---

## 5. cherry-pick: એક જ commit લેવો (3 મિનિટ)

**શું બોલવું:** "`feature/profile` માં એક જરૂરી security fix છે. પણ આખી બ્રાન્ચ નથી જોઈતી, ફક્ત એ એક commit જોઈએ."

```powershell
git log feature/profile --oneline
```
- "fix: sanitize user input" વાળી લાઈનનો hash કોપી કરો.

```powershell
git cherry-pick <hash>
git lg
```

- `<hash>` ની જગ્યાએ કોપી કરેલો hash લખો (સામાન્ય રીતે `f79bfa5`).

---

## 6. revert vs reset (4 મિનિટ)

**શું બોલવું:** "ફેરફાર પાછો ખેંચવાની બે રીત છે. `revert` સુરક્ષિત છે, `reset` ફક્ત લોકલ કામ માટે."

**revert (નવો undo commit બને છે):**
```powershell
git revert HEAD --no-edit
git lg
```

**reset (દરેક પહેલાં નવો test commit બનાવો):**

`--soft` (commit જાય, ફેરફાર staged રહે):
```powershell
Add-Content demo.txt "test"; git add demo.txt; git commit -m "test commit"
git reset --soft HEAD~1
git status
git reset --hard
Remove-Item demo.txt -ErrorAction SilentlyContinue
```

`--mixed` (commit જાય, ફેરફાર રહે પણ unstaged):
```powershell
Add-Content demo.txt "test"; git add demo.txt; git commit -m "test commit"
git reset HEAD~1
git status
Remove-Item demo.txt -ErrorAction SilentlyContinue
```

`--hard` (commit અને ફેરફાર બધું જાય):
```powershell
Add-Content demo.txt "test"; git add demo.txt; git commit -m "test commit"
git reset --hard HEAD~1
git status
```

**નિયમ બોલો:** "Shared બ્રાન્ચમાં `revert`, ફક્ત લોકલમાં `reset`."

---

## 7. reflog: ડિલીટ થયેલું પાછું લાવવું (4 મિનિટ)

**શું બોલવું:** "હવે હું ખરેખર ભૂલ કરું છું: 3 commits ગુમાવીશ, અને પછી પાછા લાવીશ."

```powershell
git lg
git reset --hard HEAD~3
git lg
```
- "મારા 3 commits ગયા!"

```powershell
git reflog
```
- `reset: moving to HEAD~3` ની **નીચેની** લાઈનનો `HEAD@{n}` જુઓ. સામાન્ય રીતે `HEAD@{1}` હશે.

```powershell
git reset --hard "HEAD@{1}"
git lg
```

- **PowerShell માં `HEAD@{1}` ને હંમેશા અવતરણ ચિહ્નોમાં લખો.** નહીંતર ભૂલ આવે છે.
- `reflog` ચલાવ્યા પછી વચ્ચે બીજો કોઈ કમાન્ડ ન ચલાવો.

---

## 8. bisect: બગ કયા commit માં આવ્યો (5 મિનિટ)

**શું બોલવું:** "પહેલાં ટેસ્ટ પાસ થતા હતા, હવે ફેલ થાય છે. 10 commits માંથી કયો ખરાબ છે?"

```powershell
git switch main
git status
node test.js
```
- ટેસ્ટ ફેલ થશે અને લાલ ભૂલ દેખાશે. આ સામાન્ય છે.

```powershell
git bisect start
git bisect bad
git bisect good v1.0
git bisect run node test.js
```
- તે `refactor: tidy total calculation` ને ખરાબ commit કહેશે.

```powershell
git bisect reset
git switch practice
```

---

## 9. merge conflict + merge vs rebase (5 મિનિટ)

**શું બોલવું:** "બે લોકોએ એક જ ફાઇલની એક જ લાઈન અલગ રીતે બદલી છે. Git નક્કી કરી શકતું નથી, એટલે આપણે નક્કી કરવું પડે."

```powershell
git switch feature/conflict-a
git merge feature/conflict-b
git status
notepad config.json
```

- ફાઇલમાં `<<<<<<<`, `=======`, `>>>>>>>` દેખાશે.
- બધું ભૂંસીને ફક્ત આ એક લાઈન રાખો, save કરો:
  `{ "currency": "INR", "taxPercent": 12 }`

```powershell
git add config.json
git commit -m "merge: resolve tax conflict"
git lg
```

- **અટકી જાઓ તો:** `git merge --abort`

**merge vs rebase:**
```powershell
git switch feature/profile
git rebase main
git lg
git reset --hard ORIG_HEAD
git merge main -m "merge main"
git lg
```

- `rebase` થી સીધી લાઈન બને છે, `merge` થી merge commit બને છે.
- "ટીમ શેર કરેલી બ્રાન્ચ પર rebase ન કરો."

---

## 10. સમાપન (3 મિનિટ)

- Cheat sheet: stash, add -p, amend, rebase -i, cherry-pick, revert/reset, reflog, bisect.
- "સૌથી મહત્વની વાત: `reflog` હોય ત્યાં સુધી commit ખોવાતા નથી."
- Q&A.

---

## બોનસ (સમય બચે તો)

```powershell
git switch main
git blame cart.js
git log -S "percent / 100" --oneline -- cart.js
git worktree add ../hotfix -b hotfix main
git worktree list
git worktree remove ../hotfix
git branch -D hotfix
```

---

## જો કંઈ બગડે તો

| સમસ્યા | ઉકેલ |
|--------|------|
| commits ખોવાઈ ગયા | `git reflog` પછી `git reset --hard "HEAD@{n}"` |
| merge વચ્ચે અટક્યા | `git merge --abort` |
| rebase વચ્ચે અટક્યા | `git rebase --abort` |
| cherry-pick વચ્ચે અટક્યા | `git cherry-pick --abort` |
| બધું બગડ્યું | ફોલ્ડર ડિલીટ કરો અને ફરી clone કરો (30 સેકન્ડ) |
