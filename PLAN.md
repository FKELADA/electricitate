# Plan du livre

Titre de travail : **Électricité : des fondements aux réseaux modernes**
Variante plus narrative : *De l'ambre au réseau : une histoire mathématique de l'électricité*

Public visé : lecteur de niveau licence scientifique (ou ingénieur curieux) qui veut comprendre, équation après équation, comment on passe des lois de l'électromagnétisme aux modèles qu'utilisent aujourd'hui les gestionnaires de réseau. Le récit reste lisible sans les démonstrations ; les démonstrations restent complètes sans le récit.

## Principes

1. **Deux fils tressés.** Un fil historique strictement chronologique (qui, quand, pourquoi, contre qui) et un fil mathématique continu : chaque équation est dérivée de celles des chapitres précédents, jamais parachutée. Quand la chronologie et la logique divergent (Lyapunov 1892 n'est appliqué aux réseaux que dans les années 1960), on suit la logique et on le dit.
2. **Un gabarit par chapitre** (voir `README.md`) :
   - *Récit* : l'épisode historique, le contexte, les débats ;
   - *Formalisation* : les équations, dérivées pas à pas (encadrés « Démonstration ») ;
   - *Vers le réseau* : ce que cette loi devient dans un réseau électrique d'aujourd'hui ;
   - *Carnet de l'ingénieur* (facultatif) : un retour d'expérience personnel de Fadi ;
   - *Ordres de grandeur* et *Pour aller plus loin* (sources primaires).
3. **Rigueur historique.** Pas de citation ni d'anecdote inventée : chaque citation a sa source, et les légendes (la pomme de Newton, l'éclair de Franklin) sont présentées comme telles.
4. **Un prologue et un épilogue qui se répondent** : un grand incident réseau raconté sans équations au début, expliqué avec tout l'appareil du livre à la fin.

## Prologue — Une journée sans électricité

Le 28 avril 2025, la péninsule Ibérique s'éteint en quelques secondes. Récit de la journée, sans équations, et les questions qu'elle pose : pourquoi si vite, pourquoi si loin, pourquoi si long à rétablir ? Le livre est la réponse.

## Partie I — L'électricité avant les équations (Antiquité – 1800)

**1. L'ambre et la pierre d'aimant.** Thalès et l'*elektron* ; Gilbert, *De Magnete* (1600) et le mot *electricus* ; la machine de Guericke ; Gray et la conduction (1729) ; Du Fay et les « deux électricités » ; la bouteille de Leyde (1745) ; Franklin, la charge qui se conserve et les signes + / −.
*Formalisation :* notion de charge, conservation, conducteurs et isolants.

**2. Mesurer une force.** Cavendish, Coulomb et la balance de torsion (1785) ; l'analogie avec Newton ; Poisson (1813), Gauss.
*Formalisation :* loi de Coulomb, champ $\vec E$, potentiel $V$, théorème de Gauss, équations de Poisson et Laplace, capacité, énergie électrostatique.

**3. La pile.** La querelle Galvani–Volta ; la pile de Volta (1800) et le premier courant permanent ; Davy et l'électrochimie.
*Formalisation :* courant, densité de courant, force électromotrice, équation de continuité $\nabla\cdot\vec\jmath + \partial_t\rho = 0$.

## Partie II — Le courant et le champ (1800 – 1890)

**4. L'aiguille d'Ørsted.** L'expérience de 1820 ; Ampère, « le Newton de l'électricité » ; Biot et Savart ; Arago et l'aimantation.
*Formalisation :* loi de Biot–Savart, force de Laplace, théorème d'Ampère, $\nabla\cdot\vec B = 0$, inductance mutuelle (premier aperçu).

**5. Ohm, Joule, Kirchhoff : le circuit.** Ohm et l'analogie avec la chaleur de Fourier (1827), un livre mal reçu ; Joule et l'équivalent mécanique (1841) ; Kirchhoff, étudiant, généralise Ohm (1845).
*Formalisation :* $\vec\jmath = \sigma\vec E$ (loi d'Ohm locale), résistance, effet Joule, lois des nœuds et des mailles comme formes intégrales de la conservation de la charge et de l'énergie. Le réseau comme graphe (matrice d'incidence).

**6. Faraday et l'induction.** Le relieur devenu savant ; 1831, l'anneau et le disque ; les lignes de force ; Lenz (1834) et Henry (auto-induction) ; Pixii et la première dynamo.
*Formalisation :* loi de Faraday–Lenz, inductance propre et mutuelle, énergie magnétique, circuits RL et RLC (première équation différentielle du livre).

**7. Maxwell : la synthèse.** Les modèles mécaniques (1861), le courant de déplacement, *A Dynamical Theory of the Electromagnetic Field* (1865), la lumière comme onde électromagnétique.
*Formalisation :* les équations sous forme locale et intégrale, conservation de la charge, équation d'onde, $c = 1/\sqrt{\mu_0\varepsilon_0}$, vecteur de Poynting (1884) et bilan d'énergie.

**8. Les maxwelliens : Heaviside, Hertz, Kelvin.** Le câble transatlantique (1858–1866) et ses déboires ; Heaviside réduit Maxwell à quatre équations vectorielles et écrit les équations des télégraphistes ; Hertz produit les ondes (1887).
*Formalisation :* équations des télégraphistes depuis Maxwell, impédance caractéristique, propagation, condition de non-distorsion de Heaviside. C'est l'ancêtre direct du modèle de ligne.

## Partie III — L'énergie mise au travail (1865 – 1900)

**9. Dynamos et moteurs.** Le principe dynamo-électrique (Siemens, 1866) ; la machine de Gramme (1869) ; la réversibilité dynamo/moteur (Vienne, 1873).
*Formalisation :* force électromotrice de rotation, couple, machine à courant continu, rendement.

**10. La guerre des courants.** Edison et Pearl Street (1882) ; Gaulard et Gibbs, puis Zipernowsky–Bláthy–Déri et le transformateur (1885) ; Ferraris et Tesla, le champ tournant ; Westinghouse ; Lauffen–Francfort (1891) et le triphasé de Dolivo-Dobrovolsky ; Niagara (1895).
*Formalisation :* pourquoi l'alternatif gagne (pertes $RI^2$ et élévation de tension), transformateur idéal puis réel, champ tournant, systèmes triphasés équilibrés.

**11. Steinmetz et les nombres complexes.** Le « petit géant » de Schenectady (1893) ; Kennelly et l'impédance.
*Formalisation :* l'approximation des régimes quasi stationnaires (de Maxwell à Kirchhoff, rigoureusement), régime sinusoïdal, phaseurs, impédance, puissance complexe $S = P + jQ$, facteur de puissance, compensation.

## Partie IV — Le réseau comme système (1900 – 1975)

**12. Interconnecter.** Des centrales isolées aux réseaux nationaux : le National Grid britannique (1926–1933), la nationalisation et EDF (1946), l'UCPTE (1951).
*Formalisation :* modèle en π de la ligne (dérivé du chapitre 8), système per-unit, transformateurs en p.u., matrice d'admittance $Y_\text{bus}$.

**13. Fortescue et les composantes symétriques.** Le mémoire de 1918 ; Clarke (1943) ; le calcul des défauts.
*Formalisation :* transformation de Fortescue, réseaux direct, inverse et homopolaire, court-circuits symétriques et dissymétriques.

**14. Park et la machine synchrone.** Blondel et les deux réactions ; Park (1929), « Two-Reaction Theory of Synchronous Machines ».
*Formalisation :* transformation de Park, équations de la machine dans le repère $dq$, réactances synchrone, transitoire et subtransitoire, modèles réduits.

**15. Calculer le réseau.** Les analyseurs de réseau analogiques (MIT, années 1930) ; les premiers ordinateurs ; Ward et Hale (1956), Newton–Raphson (Tinney et Hart, 1967), le découplé rapide (Stott et Alsac, 1974).
*Formalisation :* équations de répartition des charges (load flow), méthode de Newton–Raphson, load flow linéarisé (DC), écoulement de puissance optimal (aperçu).

## Partie V — La stabilité (1920 – aujourd'hui)

Le cœur du livre, et le domaine de la thèse.

**16. Tenir le synchronisme.** Les premiers décrochages des années 1920 ; Evans et Bergvall (1924) ; la stabilité devient une discipline (Kimbark, Crary).
*Formalisation :* équation d'oscillation (swing equation), constante d'inertie $H$, relation puissance–angle, critère des aires égales, temps critique d'élimination.

**17. Lyapunov et les méthodes directes.** La thèse de Lyapunov (1892), oubliée puis redécouverte ; son application aux réseaux (Magnusson 1947, Aylett 1958, fonctions d'énergie des années 1970–1980).
*Formalisation :* stabilité au sens de Lyapunov, fonction d'énergie transitoire, bassin d'attraction.

**18. Les petites oscillations.** Les oscillations inter-zones ; Heffron et Phillips (1952) ; de Mello et Concordia (1969) et le stabilisateur de puissance (PSS).
*Formalisation :* linéarisation, représentation d'état, valeurs propres, amortissement, facteurs de participation, synthèse d'un PSS. Exemples calculés avec G2ELin.

**19. Tension et fréquence.** L'effondrement de tension du 19 décembre 1978 en France ; Tokyo (1987) ; réglages primaire, secondaire et tertiaire.
*Formalisation :* courbes P-V et Q-V, point de nez et bifurcation col-nœud, statisme (droop), régulateurs de tension (AVR), réglage fréquence–puissance.

**20. Anatomie des grands incidents.** Nord-Est américain (1965), France (1978), Amérique du Nord et Italie (2003), séparation de l'UCTE (2006), Royaume-Uni (2019). Un chapitre de récit, chaque incident relu avec les outils des chapitres 16 à 19, et la classification IEEE de la stabilité (2004, mise à jour en 2021).

## Partie VI — Le réseau de l'électronique de puissance (1954 – aujourd'hui)

**21. Du mercure au silicium.** Le HVDC de Gotland (1954) à vapeur de mercure ; le thyristor (1957) ; l'IGBT et le HVDC à source de tension (1997).
*Formalisation :* convertisseurs, modulation, modèles moyens, transformation dans le repère $dq$ (Park, encore), boucle à verrouillage de phase (PLL).

**22. Le réseau sans inertie.** Éolien et photovoltaïque, onduleurs suiveurs (grid-following) et formateurs (grid-forming), machine synchrone virtuelle ; interactions convertisseur–réseau, simulation EMT.
*Formalisation :* modèles d'onduleurs, stabilité par impédance (critère de Nyquist généralisé), stabilité « pilotée par les convertisseurs » et résonances. Exemples G2ELin.

**23. Le réseau numérique.** Smart grids, stockage, flexibilité, prévision et IA, cybersécurité (Ukraine, 2015). Chapitre plus court, prospectif.

## Épilogue — Retour en Ibérie

L'incident du prologue relu avec les outils du livre. Ce qu'on sait, ce qui reste débattu, et la continuité de la pensée, de Coulomb aux onduleurs formateurs.

## Annexes

- **A. Outils mathématiques** : analyse vectorielle (gradient, divergence, rotationnel, Stokes, Green–Ostrogradski), nombres complexes, équations différentielles linéaires, transformées de Laplace et de Fourier, algèbre linéaire (valeurs propres), bases de stabilité des systèmes dynamiques.
- **B. Unités, constantes et notations.**
- **C. Chronologie** des découvertes et des réseaux.
- **D. Galerie des savants** (index des encadrés « Portrait »).
- **E. Code compagnon** : scripts Python des figures et des exemples numériques (`code/`), liens vers les simulations interactives d'Omega-Lab.
- **Bibliographie** : sources primaires (Coulomb 1785, Ohm 1827, Faraday 1832, Maxwell 1865 et 1873, Fortescue 1918, Park 1929…) et ouvrages de référence (Kundur, Machowski, Kimbark…).

## Ordre de rédaction proposé

1. **Chapitre pilote** : le chapitre 6 (Faraday), qui a un récit fort et une formalisation courte, pour fixer le ton et le gabarit.
2. **La partie V**, là où l'expertise est la plus solide et où le livre se distingue.
3. Le reste dans l'ordre, puis le prologue et l'épilogue en dernier.
