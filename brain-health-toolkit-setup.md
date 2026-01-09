# Brain Health Toolkit - Setup Documentation

## GitHub Repository

**Repository Name:** `brain-health-toolkit`  
**GitHub URL:** https://github.com/brainhealthtoolkit/brain-health-toolkit  
**Owner:** brainhealthtoolkit

## GitHub Pages (Live Site)

**Live Site URL:** https://brainhealthtoolkit.github.io/brain-health-toolkit/

**Configuration:**
- Deploy from: `main` branch
- Folder: `/ (root)`
- Status: ✅ Live and ready

## GoatCounter Analytics

**Dashboard URL:** https://brainhealthtoolkit.goatcounter.com  
**Site Domain:** brainhealthtoolkit.github.io

**Tracking Script (add to ALL HTML pages before `</body>`):**

```html
<script data-goatcounter="https://brainhealthtoolkit.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
```

## Project Requirements

### Site Structure
- Handful of HTML files
- CSV files for data
- Images
- JavaScript to read and display CSV content

### File Organization (Suggested)
```
brain-health-toolkit/
├── index.html              # Homepage
├── [other-pages].html      # Additional pages
├── data/
│   ├── file1.csv
│   └── file2.csv
├── images/
│   ├── image1.jpg
│   └── image2.png
├── js/
│   └── script.js           # JavaScript for CSV processing
└── README.md               # Already exists
```

## Implementation Checklist

- [ ] Clone/initialize Git repo locally
- [ ] Create HTML files with proper structure
- [ ] Add GoatCounter tracking script to **every HTML page**
- [ ] Create JavaScript to fetch and parse CSV files
- [ ] Organize CSV files in `/data` directory
- [ ] Organize images in `/images` directory
- [ ] Test locally (HTML files should work when opened directly)
- [ ] Commit and push to GitHub
- [ ] Verify site updates on GitHub Pages (takes ~1 minute)

## Important Notes

1. **All paths should be relative** - works both locally and on GitHub Pages
2. **GoatCounter script must be on every HTML page** - not just index.html
3. **Site will auto-update** - changes pushed to `main` branch deploy automatically
4. **No server-side code** - pure static HTML/CSS/JS only
5. **CSV files are fetched client-side** - JavaScript uses `fetch()` API

## Testing

- Local: Open `index.html` in browser - if it works locally, it'll work on GitHub Pages
- Live: Check https://brainhealthtoolkit.github.io/brain-health-toolkit/ after pushing
- Analytics: Visit site and check https://brainhealthtoolkit.goatcounter.com for tracking

## Git Workflow

```bash
# Initial setup
git clone https://github.com/brainhealthtoolkit/brain-health-toolkit.git
cd brain-health-toolkit

# Make changes
# ... create/edit files ...

# Commit and push
git add .
git commit -m "Add website files"
git push origin main

# Wait ~1 minute for GitHub Pages to rebuild
```

---

**Created:** 2026-01-09  
**Purpose:** Documentation for Claude Code to build and deploy static site to GitHub Pages with GoatCounter analytics
