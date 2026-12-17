# MF Tracker JSON split

`dashboard_all.json` is a wrapper with 27 individual JSON assets under its `files` property.
This package extracts those assets into their original `data/...` paths and includes a lazy-loading helper.

## Deploy
The uploaded manifest indicates these individual files already exist in the published repository.
Check the repository before copying; you may only need the `loader.js` file.

If needed, copy the `data/` directory to the repository root, preserving paths, then commit and push.

## React usage
```jsx
import { useEffect, useState } from "react";
import { loadDashboardCore, loadCategory, loadIndices } from "./loader";

export default function Dashboard() {
  const [core, setCore] = useState(null);
  const [categoryData, setCategoryData] = useState(null);

  useEffect(() => {
    loadDashboardCore().then(setCore).catch(console.error);
  }, []);

  async function openFlexiFunds() {
    setCategoryData(await loadCategory("flexi"));
  }

  if (!core) return <p>Loading dashboard...</p>;

  return (
    <>
      <h1>MF Dashboard</h1>
      <button onClick={openFlexiFunds}>Load Flexi Cap data</button>
      {categoryData && <p>Flexi data loaded.</p>}
    </>
  );
}
```

Use `loadIndices()` only on screens that need historical index data.
The helper caches each requested file for the current page session. Do not load every category at startup.
