/**
 * Accessibility Controls
 * Handles font size preferences (A/A+/A++) and high-contrast mode.
 * Preferences are persisted in localStorage (with graceful fallbacks).
 */

const FONT_SIZES = ['medium', 'large', 'xlarge'];
const STORAGE_KEYS = {
    fontSize: 'brainToolkitFontSize',
    highContrast: 'brainToolkitHighContrast'
};

function readPreference(key, fallback = null) {
    try {
        const stored = localStorage.getItem(key);
        return stored === null ? fallback : stored;
    } catch (error) {
        console.warn('Accessibility preferences unavailable:', error);
        return fallback;
    }
}

function writePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn('Accessibility preferences could not be saved:', error);
    }
}

function validateFontSize(size) {
    if (size === 'small') return 'medium'; // legacy value
    return FONT_SIZES.includes(size) ? size : 'medium';
}

function initAccessibilityControls() {
    const savedFontSize = validateFontSize(readPreference(STORAGE_KEYS.fontSize, 'medium'));
    applyFontSize(savedFontSize);
    updateFontSizeButtons(savedFontSize);

    const savedHighContrast = readPreference(STORAGE_KEYS.highContrast, 'false') === 'true';
    document.body.classList.toggle('high-contrast', savedHighContrast);
    updateHighContrastButton(savedHighContrast);

    setupEventListeners();
}

function applyFontSize(size) {
    document.documentElement.classList.remove('font-small', 'font-medium', 'font-large', 'font-xlarge');
    document.documentElement.classList.add(`font-${size}`);
}

function updateFontSizeButtons(activeSize) {
    const buttons = document.querySelectorAll('.font-size-btn');
    buttons.forEach(button => {
        const size = button.dataset.size;
        const isActive = size === activeSize;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

function updateHighContrastButton(isActive) {
    const button = document.querySelector('.high-contrast-btn');
    if (!button) return;

    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.title = isActive ? 'Disable high contrast mode' : 'Enable high contrast mode';
}

function setFontSize(size) {
    const validSize = validateFontSize(size);
    applyFontSize(validSize);
    updateFontSizeButtons(validSize);
    writePreference(STORAGE_KEYS.fontSize, validSize);
}

function toggleHighContrast() {
    const isActive = document.body.classList.toggle('high-contrast');
    updateHighContrastButton(isActive);
    writePreference(STORAGE_KEYS.highContrast, String(isActive));
}

function setupEventListeners() {
    document.querySelectorAll('.font-size-btn').forEach(button => {
        button.addEventListener('click', () => {
            setFontSize(button.dataset.size);
        });
    });

    const highContrastBtn = document.querySelector('.high-contrast-btn');
    if (highContrastBtn) {
        highContrastBtn.addEventListener('click', toggleHighContrast);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccessibilityControls);
} else {
    initAccessibilityControls();
}
