// remover.js

// 1. Define the CSS: Hide the main content area
const css = '[role="main"] { display: none !important; }';
const styleID = "facebook-feed-blocker";

function checkURL() {
    // Get the current path (e.g., "/" or "/zuck")
    const path = window.location.pathname;

    // 2. Logic: Are we on the Home Page?
    // Facebook Home is usually just "/" or "/home.php"
    // We strictly check if the path is short to avoid blocking profiles.
    const isHome = path === "/" || path === "/home.php";

    const existingStyle = document.getElementById(styleID);

    if (isHome) {
        // TURN ON: If we are on Home and style isn't there, inject it.
        if (!existingStyle) {
            const style = document.createElement("style");
            style.id = styleID;
            style.textContent = css;
            document.head.appendChild(style);
        }
    } else {
        // TURN OFF: If we are NOT on Home, remove the style.
        if (existingStyle) {
            existingStyle.remove();
        }
    }
}

// 3. The Watcher (Observer)
// This ensures the check runs every time Facebook updates the page structure
const observer = new MutationObserver(() => {
    checkURL();
});

// Start watching immediately
observer.observe(document, { childList: true, subtree: true });

// Run once on startup just in case
checkURL();