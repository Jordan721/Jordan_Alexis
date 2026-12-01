// Animate visible content without hiding it while scripts or observers initialize.
document.addEventListener('DOMContentLoaded', () => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const active = new Set();
    const seen = new WeakSet();
    let paused = false;
    try { paused = localStorage.getItem('portfolio-motion') === 'off'; } catch (_) {}
    const toggle = document.createElement('button');
    toggle.type = 'button';
    document.querySelector('.interface-dock').insertBefore(toggle, document.getElementById('readingProgress'));
    const enabled = () => !paused && !preference.matches;
    function sync() {
        document.documentElement.classList.toggle('motion-paused', !enabled());
        toggle.textContent = enabled() ? 'Motion on' : 'Motion off';
        toggle.setAttribute('aria-label', preference.matches ? 'Motion disabled by your system preference' : 'Enable animations');
        toggle.setAttribute('aria-pressed', String(enabled()));
        toggle.disabled = preference.matches;
        if (!enabled()) { active.forEach(animation => animation.cancel()); active.clear(); }
    }
    toggle.addEventListener('click', () => {
        paused = !paused;
        try { localStorage.setItem('portfolio-motion', paused ? 'off' : 'on'); } catch (_) {}
        sync();
    });
    preference.addEventListener('change', sync);
    sync();
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting || seen.has(entry.target)) return;
            seen.add(entry.target); observer.unobserve(entry.target);
            if (!enabled()) return;
            const animation = entry.target.animate([
                { opacity:.35, transform:'translateY(20px)' },
                { opacity:1, transform:'translateY(0)' }
            ], { duration:550, easing:'cubic-bezier(.2,.8,.2,1)' });
            active.add(animation);
            animation.finished.catch(() => {}).finally(() => active.delete(animation));
        });
    }, { threshold:.08 });
    document.querySelectorAll('.section-header, .project-card, .about-flow-section, .toolkit-card, .education-card, .arcade-console').forEach(element => observer.observe(element));
});
