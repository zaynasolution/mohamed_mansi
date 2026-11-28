# Saudi city directory

The searchable contact field includes all 15,513 locality records and 13 regions from the **Saudi Unified Municipal Coding — Open Dataset**, maintained by Yasser Alsamman and described by its publisher as derived from MOMRAH Unified Municipal Coding.

- Source: https://github.com/yasseralsamman/saudi-municipal-coding
- Input files: `data/source/cities.json` and `data/source/regions.json`
- Retrieved: 2026-11-28
- Source `cities.json` SHA-256: `e0170e50775f983d7ff2a34ba2a3d038f59da23275c190b098c08e57a6e23885`
- Data license: CC0 1.0 Universal; full text in `licenses/saudi-city-data-CC0.txt`.
- Local asset: `src/data/saudi-cities.json`.

The data is a locality registry, including cities, towns, villages, and other named places. It is a snapshot, not a live government directory. Visitors can enter a city manually if suggestions do not match.

The local JSON retains every source record and its identifier, with compact tuples:

```text
regions: [region ID, Arabic name, English name][]
cities:  [city ID, region ID, Arabic name, English name][]
```

`src/lib/saudiCities.ts` adds common English search aliases, Arabic spelling normalization, and prioritizes major cities. Original names remain searchable. The dataset is fetched from the portfolio's own assets only when the city field is focused; visitors' searches are not sent to an external city API.
