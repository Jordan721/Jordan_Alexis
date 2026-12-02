// Start-screen routing, searchable section navigation, and scroll progress.
// The launch screen is a native dialog; portfolio detail windows use modals.js.
document.addEventListener('DOMContentLoaded', () => {
    const launch = document.getElementById('launchScreen');
    const menu = document.getElementById('commandMenu');
    const search = document.getElementById('commandSearch');
    const links = [...document.querySelectorAll('#commandResults a')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let entering = false;
    let exitAnimation = null;
    const motionAllowed = () => !reduced.matches && !document.documentElement.classList.contains('motion-paused');
    const focusSection = id => {
        const target = document.getElementById(id);
        if (!target) return;
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
    };
    function openLaunch() {
        if (menu.open) menu.close();
        launch.showModal();
        document.body.classList.add('interface-modal-open');
    }
    launch.addEventListener('close', () => {
        document.body.classList.remove('interface-modal-open');
        exitAnimation?.cancel();
        launch.removeAttribute('aria-busy');
    });
    async function enterPortfolio(id = 'home', category, animate = true) {
        if (entering) return;
        entering = true;
        launch.setAttribute('aria-busy', 'true');
        try {
            if (animate && motionAllowed() && typeof launch.animate === 'function') {
                exitAnimation = launch.animate([
                    { opacity:1, transform:'translateY(0) scale(1)' },
                    { opacity:0, transform:'translateY(-24px) scale(1.025)' }
                ], { duration:420, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards' });
                await exitAnimation.finished;
            }
            if (!launch.open) return;
            if (category) document.querySelector(`[data-filter="${category}"]`).click();
            launch.close();
            const target = document.getElementById(id);
            if (!target) return;
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll:true });
            target.scrollIntoView({ behavior:'instant', block:'start' });
            if (animate && motionAllowed() && typeof target.animate === 'function') {
                const arrival = target.animate([
                    { opacity:.25, transform:'translateY(18px)' },
                    { opacity:1, transform:'translateY(0)' }
                ], { duration:520, easing:'cubic-bezier(.2,.8,.2,1)' });
                arrival.finished.catch(() => {});
            }
        } catch (_) {
            // Escape or another navigation action may cancel the departure.
        } finally {
            exitAnimation?.cancel();
            exitAnimation = null;
            launch.removeAttribute('aria-busy');
            entering = false;
        }
    }
    document.querySelectorAll('[data-launch]').forEach(button => button.addEventListener('click', event => {
        event.preventDefault();
        enterPortfolio(button.dataset.launch, button.dataset.category, !button.classList.contains('launch-skip'));
    }));
    launch.addEventListener('keydown', event => {
        if (event.key === 'Enter' && event.target === launch) {
            event.preventDefault();
            enterPortfolio('home');
        }
    });
    document.getElementById('replayLaunch').addEventListener('click', openLaunch);
    function filterLinks() {
        const term = search.value.trim().toLowerCase();
        links.forEach(link => { link.hidden = !link.textContent.toLowerCase().includes(term); });
        document.getElementById('commandEmpty').hidden = links.some(link => !link.hidden);
    }
    function openMenu() {
        if (launch.open) launch.close();
        search.value = ''; filterLinks(); menu.showModal(); search.focus();
        document.body.classList.add('interface-modal-open');
    }
    menu.addEventListener('close', () => document.body.classList.remove('interface-modal-open'));
    document.getElementById('openCommand').addEventListener('click', openMenu);
    document.getElementById('closeCommand').addEventListener('click', () => menu.close());
    search.addEventListener('input', filterLinks);
    search.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            const first = links.find(link => !link.hidden);
            if (first) { event.preventDefault(); menu.close(); focusSection(first.hash.slice(1)); }
        }
    });
    links.forEach(link => link.addEventListener('click', event => {
        event.preventDefault(); menu.close(); focusSection(link.hash.slice(1));
    }));
    document.addEventListener('keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault(); menu.open ? menu.close() : openMenu();
        }
    });
    let pending = false;
    function progress() {
        const range = document.documentElement.scrollHeight - innerHeight;
        const amount = range > 0 ? Math.round(scrollY / range * 100) : 0;
        document.getElementById('readingProgress').textContent = `${amount}%`;
        pending = false;
    }
    addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(progress); } }, { passive:true });
    addEventListener('resize', progress);
    progress();
    // Deep links go straight to the requested content; the start screen stays replayable.
    if (!location.hash && typeof launch.showModal === 'function') openLaunch();
});
