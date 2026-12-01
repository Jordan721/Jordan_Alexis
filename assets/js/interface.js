document.addEventListener('DOMContentLoaded', () => {
    const launch = document.getElementById('launchScreen');
    const menu = document.getElementById('commandMenu');
    const search = document.getElementById('commandSearch');
    const links = [...document.querySelectorAll('#commandResults a')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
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
    launch.addEventListener('close', () => document.body.classList.remove('interface-modal-open'));
    document.querySelectorAll('[data-launch]').forEach(button => button.addEventListener('click', event => {
        event.preventDefault();
        launch.close();
        if (button.dataset.category) document.querySelector(`[data-filter="${button.dataset.category}"]`).click();
        focusSection(button.dataset.launch);
    }));
    launch.addEventListener('keydown', event => {
        if (event.key === 'Enter' && event.target === launch) {
            launch.close(); focusSection('home');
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
