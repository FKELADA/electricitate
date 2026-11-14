# Électricité : des fondements aux réseaux modernes

Livre en cours de rédaction. L'histoire de l'électricité racontée dans l'ordre des découvertes, de l'ambre de Thalès aux onduleurs formateurs de réseau, et, à chaque étape, les équations dérivées pas à pas : Coulomb, Ohm, Faraday, Maxwell, puis les lignes, les phaseurs, les composantes symétriques, la machine synchrone, le load flow et la stabilité des réseaux électriques.

Le plan détaillé est dans [PLAN.md](PLAN.md).

## Compiler

Il faut une distribution TeX récente (TeX Live 2024 ou plus) avec LuaLaTeX et biber.

```sh
latexmk          # produit build/main.pdf
latexmk -pvc     # recompile à chaque sauvegarde
```

## Organisation

| Dossier | Contenu |
|---|---|
| `chapitres/` | un fichier par chapitre (`NN-titre.tex`) |
| `annexes/` | outils mathématiques, notations, chronologie |
| `preamble/livre.sty` | polices (Libertinus), notations, encadrés |
| `figures/` | figures TikZ / circuitikz et images |
| `code/` | scripts Python des figures et des exemples numériques |

Chaque chapitre suit le même gabarit : **Récit** (l'épisode historique), **Formalisation** (les équations, démontrées), **Vers le réseau** (ce que la loi devient dans un réseau d'aujourd'hui), **Pour aller plus loin** (sources primaires). Encadrés : *Portrait*, *Démonstration*, *Vers le réseau*, *Carnet de l'ingénieur*, *Ordres de grandeur*.
