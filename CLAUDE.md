# Livre-Electricite

Livre co-rédigé par Fadi et Claude, en français : l'électricité racontée dans l'ordre chronologique (récit des savants) et dérivée équation après équation, des lois de l'électromagnétisme jusqu'aux modèles des réseaux électriques et de leur stabilité. LaTeX (LuaLaTeX, classe KOMA `scrbook`).

## Commandes

| Commande | Effet |
|---|---|
| `latexmk` | Compile `main.tex` en `build/main.pdf` (LuaLaTeX + biber, voir `.latexmkrc`) |
| `latexmk -pvc` | Recompile à chaque sauvegarde |
| `latexmk -c` | Nettoie `build/` (garde le PDF) |

TeX Live 2026 est installé (`C:\texlive\2026`). Avant de committer : `latexmk` doit finir sans erreur (`grep '^!' build/main.log` vide).

## Où sont les choses

- `PLAN.md` : le plan détaillé, référence de la co-rédaction. Toute modification du plan s'y reporte d'abord.
- `main.tex` : parties et `\include` des chapitres. `preamble/livre.sty` : polices, notations, encadrés.
- `chapitres/NN-titre.tex` : un fichier par chapitre ; `annexes/` ; `figures/` (TikZ, circuitikz, PDF générés) ; `code/` (scripts Python des figures et exemples numériques).
- `bibliographie.bib` : sources primaires d'abord, ouvrages de référence ensuite.

## Règles de rédaction

- **Gabarit de chapitre** : Récit → Formalisation → encadré `versreseau` → *Pour aller plus loin*. Encadrés disponibles : `portrait`, `demonstration`, `versreseau`, `carnet`, `ordres`. Dates en marge avec `\annee{1831}`. Ce qui reste à écrire : `\afaire{…}`.
- **Le récit est lisible sans les démonstrations, et les démonstrations complètes sans le récit.**
- **Aucune citation, date ou anecdote inventée.** Chaque citation a sa source dans `bibliographie.bib`. En cas de doute sur un fait historique, le marquer `\afaire{vérifier : …}` plutôt que l'affirmer. Les légendes sont présentées comme des légendes.
- **Chaque équation est dérivée** de celles des chapitres précédents ou de l'annexe A, avec un renvoi (`\cref`). Pas d'équation parachutée.
- **Notations** : uniquement les macros de `preamble/livre.sty` (`\vect`, `\dd`, `\divg`, `\rotn`, `\cplx`, `\ju`…), pour pouvoir changer une convention à un seul endroit. Unités avec `\qty{…}{…}` (siunitx).
- **Encadré `carnet`** : réservé aux expériences personnelles de Fadi. Claude ne l'écrit jamais à sa place ; il peut proposer un emplacement avec `\afaire{carnet : …}`.
- Style : français soigné, phrases courtes dans le récit, ton de conteur sans emphase ; vouvoiement du lecteur évité (« on », « nous »).
- Le contenu peut reprendre et approfondir le cours interactif Omega-Lab (`../Omega-Lab`) et les exemples de G2ELin (`../G2ELin`), mais sans copier de matériel issu de `Omega-Lab/slides/` (gabarit d'entreprise).
