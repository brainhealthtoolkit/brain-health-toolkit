/**
 * Support Links CSV Loader
 * Dynamically loads and displays support links from CSV file
 */

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Parse CSV data
function parseCSV(csv) {
    const lines = csv.split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue; // Skip empty lines

        const values = [];
        let current = '';
        let inQuotes = false;

        // Parse CSV handling quoted fields
        for (let j = 0; j < lines[i].length; j++) {
            const char = lines[i][j];

            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        values.push(current.trim()); // Add last value

        // Create object from headers and values
        if (values.length === headers.length) {
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = values[index];
            });
            data.push(obj);
        }
    }

    return data;
}

// Create HTML card for a support link
function createSupportLinkCard(link) {
    const serviceName = escapeHtml(link['Service Name'] || '');
    const description = escapeHtml(link['Description'] || '');
    const coverage = link['Coverage'] || '';
    const url = escapeHtml(link['Link'] || '#');

    // Generate badges based on coverage
    let badgesHTML = '';
    const coverageLower = coverage.toLowerCase().trim();

    // Derbyshire district names that should be styled purple
    const derbyshireDistricts = [
        'amber valley',
        'bolsover',
        'chesterfield',
        'derbyshire dales',
        'erewash',
        'high peak',
        'north east derbyshire',
        'south derbyshire'
    ];

    // Check if coverage is a Derbyshire district
    const isDistrict = derbyshireDistricts.includes(coverageLower);

    if (coverageLower === 'derbyshire and derby') {
        // Two stacked badges
        badgesHTML = `
            <div class="support-link-badges-stacked">
                <span class="support-link-badge badge-derbyshire">Derbyshire</span>
                <span class="support-link-badge badge-derby">Derby</span>
            </div>
        `;
    } else if (coverageLower === 'chesterfield and north east derbyshire') {
        // Split into two purple badges with district names
        badgesHTML = `
            <div class="support-link-badges-stacked">
                <span class="support-link-badge badge-derbyshire">Chesterfield</span>
                <span class="support-link-badge badge-derbyshire">North East Derbyshire</span>
            </div>
        `;
    } else if (isDistrict) {
        // District names show as-is but styled purple
        badgesHTML = `<span class="support-link-badge badge-derbyshire">${escapeHtml(coverage)}</span>`;
    } else if (coverageLower === 'derbyshire') {
        badgesHTML = `<span class="support-link-badge badge-derbyshire">Derbyshire</span>`;
    } else if (coverageLower === 'derby') {
        badgesHTML = `<span class="support-link-badge badge-derby">Derby</span>`;
    } else {
        // Fallback for any other coverage values
        badgesHTML = `<span class="support-link-badge">${escapeHtml(coverage)}</span>`;
    }

    return `
        <div class="support-link-card">
            <div class="support-link-header">
                <h3 class="support-link-title">
                    <i class="bi bi-link-45deg"></i>
                    ${serviceName}
                </h3>
                ${badgesHTML}
            </div>
            <p class="support-link-description">${description}</p>
            <a href="${url}" class="support-link-btn" target="_blank" rel="noopener noreferrer">
                Visit Service
                <i class="bi bi-arrow-right"></i>
            </a>
        </div>
    `;
}

// Load and display support links
async function loadSupportLinks(page, section, containerId) {
    console.log(`Loading support links for page: "${page}", section: "${section}", container: "${containerId}"`);

    try {
        console.log('Fetching CSV from: data/support-links.csv');
        const response = await fetch('data/support-links.csv');

        if (!response.ok) {
            throw new Error(`Failed to load support links: ${response.status} ${response.statusText}`);
        }

        const csvText = await response.text();
        console.log('CSV loaded, length:', csvText.length);

        const links = parseCSV(csvText);
        console.log('Parsed links:', links.length);
        console.log('All links:', links);

        // Filter links by page and section (case-insensitive)
        const filteredLinks = links.filter(link => {
            const linkPage = (link['Page'] || '').toLowerCase().trim();
            const linkSection = (link['Section'] || '').toLowerCase().trim();
            const matches = linkPage === page.toLowerCase() && linkSection === section.toLowerCase();
            console.log(`Link: "${link['Service Name']}" - Page: "${linkPage}" (looking for "${page}"), Section: "${linkSection}" (looking for "${section}") - Match: ${matches}`);
            return matches;
        });

        console.log('Filtered links:', filteredLinks.length);
        console.log('Filtered data:', filteredLinks);

        // Get container element
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`Container ${containerId} not found`);
            return;
        }

        console.log('Container found:', containerId);

        // Generate HTML
        if (filteredLinks.length === 0) {
            console.warn('No links matched the filter criteria');
            container.innerHTML = '<p class="no-links-message">No support links available at this time.</p>';
        } else {
            const cardsHTML = filteredLinks.map(link => createSupportLinkCard(link)).join('');
            container.innerHTML = `<div class="support-links-grid">${cardsHTML}</div>`;
            console.log('Cards rendered successfully');
        }

    } catch (error) {
        console.error('Error loading support links:', error);
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = '<p class="error-message">Unable to load support links. Please try again later.</p>';
        }
    }
}

// Initialize support links when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Support links script loaded');

    // Check which page we're on and load appropriate links
    const bodyClass = document.body.className;
    console.log('Body class:', bodyClass);

    if (bodyClass.includes('theme-mental')) {
        console.log('Loading support links for mental health page');
        // Keep Mentally Active page
        loadSupportLinks('keep-mentally-active', 'keep learning throughout life', 'support-links-learning');
        loadSupportLinks('keep-mentally-active', 'look after your mental health', 'support-links-mental-health');
    }

    if (bodyClass.includes('theme-move')) {
        console.log('Loading support links for move your body page');
        // Move Your Body page
        loadSupportLinks('move-your-body', 'be physically active', 'support-links-activity');
    }

    if (bodyClass.includes('theme-eat')) {
        console.log('Loading support links for eat for your brain page');
        // Eat for Your Brain page
        loadSupportLinks('eat-for-your-brain', 'healthy eating', 'support-links-healthy-eating');
        loadSupportLinks('eat-for-your-brain', 'healthy weight', 'support-links-healthy-weight');
    }

    if (bodyClass.includes('theme-connect')) {
        console.log('Loading support links for stay connected page');
        // Stay Connected page
        loadSupportLinks('stay-connected', 'stay connected', 'support-links-stay-connected');
    }

    if (bodyClass.includes('theme-senses')) {
        console.log('Loading support links for hearing and vision page');
        // Hearing and Vision page
        loadSupportLinks('hearing-and-vision', 'hearing and vision', 'support-links-hearing-vision');
    }

    if (bodyClass.includes('theme-health')) {
        console.log('Loading support links for manage conditions page');
        // Manage Conditions page
        loadSupportLinks('manage-conditions', 'manage conditions', 'support-links-manage-conditions');
    }

    if (bodyClass.includes('theme-sleep')) {
        console.log('Loading support links for sleep well page');
        // Sleep Well page
        loadSupportLinks('sleep-well', 'sleep well', 'support-links-sleep-well');
    }

    if (bodyClass.includes('theme-protect')) {
        console.log('Loading support links for protect your head page');
        // Protect Your Head page
        loadSupportLinks('protect-your-head', 'protect your head', 'support-links-protect-your-head');
    }

    if (bodyClass.includes('theme-smoking-alcohol')) {
        console.log('Loading support links for stop smoking and alcohol page');
        // Stop Smoking & Cut Down Alcohol page
        loadSupportLinks('stop-smoking-alcohol', 'stop smoking', 'support-links-stop-smoking');
        loadSupportLinks('stop-smoking-alcohol', 'reduce alcohol', 'support-links-reduce-alcohol');
    }

    // Add more page checks here as needed for other pages
});
