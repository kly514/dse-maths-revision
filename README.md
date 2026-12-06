# HKDSE Maths Past Paper Revision

Interactive single-file revision app (`index.html`) for HKDSE Mathematics (Compulsory Part) past papers.
Open `index.html` in a browser: no install, no backend. Progress is saved in your browser (localStorage).

- Step-by-step animated lessons with M/A marks from the HKEAA marking schemes
- Interactive diagrams (2D plots, 3D figures), traps, scratchpad, timer
- Original figures from the HKEAA papers shown under each question that has one (src/figs.js, 322 crops)
- 3D questions show a side panel: data given in the question, then results that unlock step by step (src/facts3d.js)
- Weakness dashboard by topic

## Content
- 2025: Paper 1 (Q1–19), Paper 2 MC (Q1–45)
- 2024: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand and matched with published keys)
- 2023: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand and matched with published keys)
- 2022: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand and matched with published keys)
- 2021: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand and matched with published keys)
- 2020: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand and matched with published keys)
- 2019: Paper 1 (Q1–19), Paper 2 MC (Q1–45, official HKEAA key with % correct, also solved by hand)
- 2018: Paper 1 (Q1–19), Paper 2 MC (Q1–45, official HKEAA key with % correct, also solved by hand)
- 2017: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand, matches published key 45/45)
- 2016: Paper 1 (Q1–20), Paper 2 MC (Q1–45, solved by hand, matches published key 45/45)
- 2015: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand, matches published key 45/45)
- 2014: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand, matches published key 45/45)
- 2013: Paper 1 (Q1–19), Paper 2 MC (Q1–45, official HKEAA key with % correct, also solved by hand)
- 2012: Paper 1 (Q1–19), Paper 2 MC (Q1–45, solved by hand, matches published key 45/45)
- Practice Paper: Paper 1 (Q1–19), Paper 2 MC (Q1–45, official HKEAA key, also solved by hand)
- Sample Paper: Paper 1 (Q1–19), Paper 2 MC (Q1–45, official HKEAA key, also solved by hand)

## Building
Question data lives in `src/data_*.js`. Run `cd src && python3 build.py` to rebuild `index.html`.
