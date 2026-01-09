// Custom zoom system that scales entire page while keeping elements in place
let currentZoom = 1;
const minZoom = 0.5;
const maxZoom = 2;
const zoomStep = 0.1;

function applyZoom(zoomLevel) {
    const wrapper = document.getElementById('wrapper');
    if (!wrapper) return;
    
    // Apply zoom via CSS transform - scales everything proportionally
    wrapper.style.transform = `scale(${zoomLevel})`;
    wrapper.style.transformOrigin = 'top center';
    
    currentZoom = zoomLevel;
    
    // Store zoom level in localStorage
    localStorage.setItem('pageZoom', zoomLevel);
}

// Load saved zoom level on page load
window.addEventListener('load', function() {
    const savedZoom = localStorage.getItem('pageZoom');
    if (savedZoom) {
        applyZoom(parseFloat(savedZoom));
    }
});

// Handle Ctrl + Scroll wheel zoom
document.addEventListener('wheel', function(event) {
    if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        
        if (event.deltaY < 0) {
            // Scroll up = zoom in
            const newZoom = Math.min(currentZoom + zoomStep, maxZoom);
            applyZoom(newZoom);
        } else {
            // Scroll down = zoom out
            const newZoom = Math.max(currentZoom - zoomStep, minZoom);
            applyZoom(newZoom);
        }
    }
}, { passive: false });

// Handle Ctrl + Plus/Minus keyboard zoom
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey || event.metaKey) {
        if (event.key === '+' || event.key === '=') {
            event.preventDefault();
            const newZoom = Math.min(currentZoom + zoomStep, maxZoom);
            applyZoom(newZoom);
        } else if (event.key === '-') {
            event.preventDefault();
            const newZoom = Math.max(currentZoom - zoomStep, minZoom);
            applyZoom(newZoom);
        } else if (event.key === '0') {
            event.preventDefault();
            applyZoom(1); // Reset to 100%
        }
    }
});

// Handle pinch zoom on mobile/trackpad
let lastDistance = 0;
document.addEventListener('touchmove', function(e) {
    if (e.touches.length === 2) {
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        const distance = Math.hypot(
            touch2.clientX - touch1.clientX,
            touch2.clientY - touch1.clientY
        );
        
        if (lastDistance > 0) {
            const delta = distance - lastDistance;
            if (Math.abs(delta) > 5) {
                if (delta > 0) {
                    // Zoom in
                    const newZoom = Math.min(currentZoom + zoomStep * 0.5, maxZoom);
                    applyZoom(newZoom);
                } else {
                    // Zoom out
                    const newZoom = Math.max(currentZoom - zoomStep * 0.5, minZoom);
                    applyZoom(newZoom);
                }
            }
        }
        lastDistance = distance;
    }
}, { passive: true });

document.addEventListener('touchend', function() {
    lastDistance = 0;
});

