# The American Presidency

An interactive reference to the 47 presidencies of the United States: profiles, key events, quotations, and two published expert surveys shown side by side.

## Run it

```
npm install
npm run dev       # local site
npm run verify    # data checks
npm run build     # production build in dist/
```

## Where the data comes from

- **Ratings**: 2024 Presidential Greatness Project expert survey (45 people) and C-SPAN Historians Survey 2021 (44 people). Exact figures, scales and caveats are in `sources/surveys.json`. The site never averages the two.
- **Quotations**: each has its occasion and date in `src/data/presidents.json` (`quoteSource`, `quoteStatus`).
- **Portraits**: loaded from Wikimedia Commons (still to do: store them with the site).
- **Texts**: written for this site. `CORRECTIONS.md` lists what the December 2026 fact-check changed.

The "positive / mixed / negative" labels on events are an editorial judgement, not data.
