# Data‑driven “Support” links via CSV (static HTML + JS)

This document outlines how to populate the “What Support Is Available in Derby and Derbyshire?” lists from a CSV file on a static site (no Python/R/server required). It uses plain JavaScript `fetch()` to load a CSV and inject links into the page.

## Overview
- Works on static hosting (GitHub Pages, Netlify, S3, etc.).
- Keep the CSV in the repo (e.g., `data/support-links.csv`) so it’s same‑origin and easy to fetch.
- Minimal JS parses the CSV and renders list items into a target container.
- Optional: add a `topic` column to filter links per subpage (e.g., `move-body`, `eat-brain`).

## Recommended CSV shape
Place at `data/support-links.csv` (create the folder if needed).

Columns (suggested):
- `label`: Link text
- `url`: Destination URL
- `description`: Short supporting text (optional)
- `audience`: e.g., Public, Professionals (optional)
- `topic`: page key to filter by (optional; e.g., `move-body`, `stop-smoking-alcohol`)

Example:
```
label,url,description,audience,topic
Live Life Better Derbyshire,https://www.livelifebetterderbyshire.org.uk/,Healthy lifestyle & weight management,Public,move-body
Livewell Derby,https://www.livewellderby.co.uk/,Activity & weight programmes in Derby,Public,move-body
NHS Health Checks,https://www.nhs.uk/conditions/nhs-health-check/,Check blood pressure, cholesterol & diabetes risk,Public,manage-conditions
NHS Talking Therapies,https://www.nhs.uk/service-search/mental-health/find-an-nhs-talking-therapies-service,Support for anxiety/depression,Public,mentally-active
```

## HTML hook
Add an element where links should appear (already present in subpages). Give it an ID or data attribute to target.

Example (already similar in subpages):
```
<ul class="support-list" id="support-list"></ul>
```
Optionally mark the page/topic on the `<body>` to filter rows:
```
<body class="theme-move" data-topic="move-body">
```

## JavaScript (simple parser)
Below is a minimal, dependency‑free approach. It handles simple CSV (no embedded commas in quoted fields). For robust parsing, see PapaParse below.

```html
<script>
(function(){
  const container = document.querySelector('#support-list');
  if (!container) return;

  const topic = document.body.getAttribute('data-topic');
  fetch('data/support-links.csv')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load CSV');
      return res.text();
    })
    .then(text => {
      const rows = text.trim().split(/\r?\n/);
      const headers = rows.shift().split(',').map(h => h.trim());
      const items = rows.map(line => {
        const cols = line.split(','); // simple split; see PapaParse for complex CSV
        const obj = {};
        headers.forEach((h, i) => obj[h] = (cols[i]||'').trim());
        return obj;
      }).filter(item => !topic || item.topic === topic);

      const frag = document.createDocumentFragment();
      items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'support-list-item';
        li.innerHTML = `
          <i class="bi bi-arrow-right"></i>
          <span>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)}</a>
            ${item.description ? ` — ${escapeHtml(item.description)}` : ''}
          </span>`;
        frag.appendChild(li);
      });
      container.innerHTML = '';
      container.appendChild(frag);
    })
    .catch(err => {
      console.error('Support links error:', err);
    });

  function escapeHtml(s){
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]||c));
  }
})();
</script>
```

Notes:
- For pages with multiple support blocks, use different IDs (e.g., `#support-list-activity`) and call the loader per block.
- If you don’t want to add `data-topic` on `<body>`, pass a constant filter (e.g., `'move-body'`) into the script.

## Robust CSV parsing (optional)
If you expect commas, quotes, or newlines in fields, use [PapaParse](https://www.papaparse.com/):
```html
<script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
<script>
Papa.parse('data/support-links.csv', {
  download: true,
  header: true,
  complete: (results) => {
    const topic = document.body.getAttribute('data-topic');
    const items = results.data.filter(r => !topic || r.topic === topic);
    // render items to .support-list as above
  }
});
</script>
```

## Development & hosting tips
- `fetch()` does not work reliably from `file://`. Run a local server:
  - Node: `npx serve` or `npx http-server`
  - Python: `python -m http.server 8080`
- Ensure the CSV is same‑origin (hosted alongside your HTML) to avoid CORS issues.
- Consider caching headers for the CSV if it rarely changes.

## Accessibility & UX
- Keep semantic lists (`<ul><li>`) for screen readers.
- Use clear, descriptive link text (no “click here”).
- Add `rel="noopener noreferrer"` on external links and consider an “opens in new tab” hint if appropriate.
- Provide a static fallback list in HTML if JS fails (progressive enhancement) — JS can replace it if the CSV loads.

## Security
- Sanitize CSV values before injecting into the DOM (see `escapeHtml()` in the snippet).
- Only load CSV from trusted sources (ideally within the same repo/host).

## Rollout plan
1. Create `data/support-links.csv` using the recommended columns.
2. Add `id="support-list"` to each Support block you want to populate.
3. Add the JS snippet (either page‑specific or in a small module) and set `data-topic` on `<body>`.
4. Test locally with a simple HTTP server.
5. Deploy; verify links render and external links open safely.

