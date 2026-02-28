/**
 * BMeals V2 — app.js
 * Handles screen navigation and interactive UI state.
 */

const SCREENS = ['patient', 'onboard', 'clinician', 'audit', 'rules'];

/**
 * Switch the visible screen by name.
 * @param {string} name - one of the SCREENS values
 */
function showScreen(name) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(function (s) {
        s.classList.remove('active');
    });

    // Deactivate all nav tabs
    document.querySelectorAll('.nav-tab').forEach(function (t) {
        t.classList.remove('active');
    });

    // Show selected screen
    var target = document.getElementById('screen-' + name);
    if (target) {
        target.classList.add('active');
    }

    // Activate the corresponding tab
    var idx = SCREENS.indexOf(name);
    var tabs = document.querySelectorAll('.nav-tab');
    if (idx >= 0 && tabs[idx]) {
        tabs[idx].classList.add('active');
    }

    // Update URL hash for shareability (without scrolling)
    if (history.replaceState) {
        history.replaceState(null, '', '#' + name);
    }
}

/**
 * Toggle a chip's selected state (side-effect multi-select).
 * @param {HTMLElement} el - the chip element
 */
function toggleChip(el) {
    var isSelected = el.classList.toggle('selected');
    el.setAttribute('aria-checked', isSelected ? 'true' : 'false');
}

/**
 * On page load: read hash to restore the screen, or show patient by default.
 */
(function init() {
    var hash = window.location.hash.replace('#', '');
    if (hash && SCREENS.includes(hash)) {
        showScreen(hash);
    }
})();
