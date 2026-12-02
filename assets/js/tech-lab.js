// Hero chart, project category filters, and reaction challenge.
// All chart data is illustrative; the larger data/puzzle lab lives in playground.js.
document.addEventListener('DOMContentLoaded', () => {
    const series = { sessions: [18, 29, 24, 42, 34, 57, 49, 68, 59, 82, 73, 94], retention: [62, 68, 65, 73, 70, 78, 74, 81, 79, 86, 84, 91] };
    const chart = document.getElementById('signalBars');
    const bars = series.sessions.map((_, index) => {
        const bar = document.createElement('div');
        bar.className = 'signal-bar';
        bar.style.setProperty('--bar-index', index);
        const valueLabel = document.createElement('span');
        const periodLabel = document.createElement('small');
        periodLabel.textContent = String(index + 1).padStart(2, '0');
        bar.append(valueLabel, periodLabel);
        return bar;
    });
    chart.replaceChildren(...bars);
    function render(metric) {
        series[metric].forEach((value, index) => {
            // Reuse bars so their existing heights can transition to the next metric.
            bars[index].style.setProperty('--value', value + '%');
            bars[index].querySelector('span').textContent = `${value}${metric === 'retention' ? '%' : 'k'}`;
        });
        document.getElementById('signalSummary').textContent = metric === 'sessions' ? 'Sessions grow from 18k to 94k across 12 sample periods.' : 'Retention grows from 62% to 91% across 12 sample periods.';
    }
    document.querySelectorAll('[data-metric]').forEach(button => button.addEventListener('click', () => {
        document.querySelectorAll('[data-metric]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        render(button.dataset.metric);
    }));
    render('sessions');

    const cards = [...document.querySelectorAll('#projects .project-card')];
    cards.forEach(card => {
        const name = card.querySelector('h3').textContent;
        card.dataset.category = name === 'Game Vault' || name === 'Dimensional Playground' ? 'gaming' : name === 'Data Pipeline' || name === 'YUU Capstone Projects' ? 'data' : 'development';
    });
    document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
        const category = button.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        document.getElementById('projects').classList.toggle('is-filtered', category !== 'all');
        cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
        const count = cards.filter(card => !card.hidden).length;
        document.getElementById('filterStatus').textContent = category === 'all' ? 'All projects · expand the archive for more' : `${count} ${count === 1 ? 'project' : 'projects'} in this category`;
    }));

    const target = document.getElementById('reactionTarget');
    const start = document.getElementById('reactionStart');
    const status = document.getElementById('reactionStatus');
    let timer, readyAt, state = 'idle', best = Infinity;
    start.addEventListener('click', () => {
        clearTimeout(timer);
        state = 'waiting';
        target.dataset.state = state;
        target.textContent = 'Wait for cyan…';
        start.disabled = true;
        status.textContent = 'Get ready. Use click, Enter, or Space on the target.';
        target.focus({ preventScroll: true });
        timer = setTimeout(() => {
            state = 'ready';
            target.dataset.state = state;
            target.textContent = 'HIT IT';
            readyAt = performance.now();
        }, 1500 + Math.random() * 2500);
    });
    target.addEventListener('click', () => {
        if (state === 'idle') return;
        clearTimeout(timer);
        if (state === 'waiting') {
            status.textContent = 'Too early! Start another round and wait for cyan.';
        } else {
            const elapsed = Math.round(performance.now() - readyAt);
            best = Math.min(best, elapsed);
            status.textContent = `${elapsed} ms reaction · Session best: ${best} ms. Play again?`;
        }
        state = 'idle';
        target.dataset.state = state;
        target.textContent = 'READY FOR ANOTHER ROUND';
        start.disabled = false;
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && state !== 'idle') {
            clearTimeout(timer); state = 'idle'; start.disabled = false;
            target.dataset.state = state; target.textContent = 'ROUND PAUSED';
            status.textContent = 'Start a new round when you’re ready.';
        }
    });
});
