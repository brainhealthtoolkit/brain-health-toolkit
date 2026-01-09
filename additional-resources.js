/**
 * Additional Resources loader
 * Renders cards based on data/additional-resources.csv
 */
(function() {
    const CSV_PATH = 'data/additional-resources.csv';
    const CONTAINER_ID = 'additional-resources-grid';

    const FALLBACK_PARSE = csv => {
        const lines = csv.split('\n').filter(line => line.trim().length);
        const headers = lines.shift().split(',').map(h => h.trim());
        return lines.map(line => {
            const values = [];
            let current = '';
            let inQuotes = false;
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    values.push(current.trim());
                    current = '';
                } else {
                    current += char;
                }
            }
            values.push(current.trim());
            const record = {};
            headers.forEach((header, idx) => {
                record[header] = values[idx] || '';
            });
            return record;
        });
    };

    function normaliseText(value) {
        if (!value) return '';
        let output = value
            .replace(/\s\uFFFD\s/g, segment => segment.replace('\uFFFD', '–'))
            .replace(/\uFFFD/g, "'")
            .replace(/\u2019/g, "'")
            .trim();
        if (output.startsWith('"') && output.endsWith('"')) {
            output = output.slice(1, -1).trim();
        }
        return output;
    }

    function getHostLabel(url) {
        try {
            const { host } = new URL(url);
            return host.replace(/^www\./, '');
        } catch (_) {
            return 'Resource';
        }
    }

    function getTypeIcon(typeValue) {
        const map = {
            'video': 'bi-play-circle',
            'poster': 'bi-file-earmark-image',
            'booklet': 'bi-book',
            'information': 'bi-info-circle',
            'audio': 'bi-volume-up',
            'case study': 'bi-people',
            'survey': 'bi-clipboard-data',
            'report': 'bi-file-earmark-text',
            'mixed': 'bi-grid',
            'multiple': 'bi-collection',
            'default': 'bi-journal-text'
        };
        const key = typeValue.toLowerCase();
        return map[key] || map.default;
    }

    function createCard(record) {
        const organisation = normaliseText(record['Organisation']);
        const description = normaliseText(record['Description']);
        const link = normaliseText(record['Link']);
        const type = normaliseText(record['Type']);
        const safeDescription = typeof escapeHtml === 'function' ? escapeHtml(description) : description;
        const badgeLabel = typeof escapeHtml === 'function' ? escapeHtml(organisation) : organisation;
        const url = typeof escapeHtml === 'function' ? escapeHtml(link) : link;
        const buttonText = "Take me to the resource";
        const iconClass = getTypeIcon(type || 'default');

        return `
            <div class="support-link-card additional-resource-card">
                <div class="support-link-header">
                    <h3 class="support-link-title">
                        <i class="bi ${iconClass}"></i>
                        ${badgeLabel}
                    </h3>
                </div>
                <p class="support-link-description">${safeDescription}</p>
                <a href="${url}" class="support-link-btn additional-resource-btn" target="_blank" rel="noopener noreferrer">
                    ${buttonText}
                    <i class="bi bi-arrow-right"></i>
                </a>
            </div>
        `;
    }

    async function loadAdditionalResources() {
        const container = document.getElementById(CONTAINER_ID);
        if (!container) return;

        try {
            container.innerHTML = '<p class="loading-message">Loading additional resources…</p>';
            const response = await fetch(CSV_PATH);
            if (!response.ok) {
                throw new Error(`Failed to load additional resources: ${response.status} ${response.statusText}`);
            }
            const csvText = await response.text();
            const parser = typeof parseCSV === 'function' ? parseCSV : FALLBACK_PARSE;
            const records = parser(csvText).filter(item => normaliseText(item['Link']));

            if (!records.length) {
                container.innerHTML = '<p class="no-links-message">Additional resources will be added soon. Please check back.</p>';
                return;
            }

            container.innerHTML = records.map(createCard).join('');
        } catch (error) {
            console.error(error);
            container.innerHTML = '<p class="error-message">Unable to load additional resources right now. Please try again later.</p>';
        }
    }

    document.addEventListener('DOMContentLoaded', loadAdditionalResources);
})();
