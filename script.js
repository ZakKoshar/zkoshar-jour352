// Filter the player table by position.
const buttons = document.querySelectorAll('[data-filter]');
const rows = document.querySelectorAll('[data-position]');
const status = document.querySelector('#filter-status');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const position = button.dataset.filter;
        let count = 0;
        rows.forEach(row => {
            const show = position === 'all' || row.dataset.position === position;
            row.hidden = !show;
            if (show) count++;
        });
        buttons.forEach(item => {
            item.setAttribute('aria-pressed', String(item === button));
        });
        status.textContent = `Showing ${count} player${count === 1 ? '' : 's'}.`;
    });
});

// Resize each Datawrapper graphic to its actual content height.
window.addEventListener('message', function(event) {
    const heights = event.data && event.data['datawrapper-height'];
    if (!heights) return;
    document.querySelectorAll('.chart iframe').forEach(function(frame) {
        if (event.source !== frame.contentWindow || event.origin !== new URL(frame.src).origin) return;
        const id = new URL(frame.src).pathname.split('/')[1];
        const height = Number(heights[id]);
        if (height > 0 && height < 5000) frame.style.height = height + 'px';
    });
});
