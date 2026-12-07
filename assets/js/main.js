// Page initialization, active navigation, and experience filtering.
// Classic-script globals are used by the inline journey controls in index.html.
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSiteNavigation();
    initScrollNavigation();


    initHTimeline();
    initJourneyChapters();

});

// Active section tracking and the one-time experience counter.

// Animate the experience stats counters — called once when #experience enters view
let _expStatsTriggered = false;

function triggerExpStats() {
    if (_expStatsTriggered) return;
    _expStatsTriggered = true;
    document.querySelectorAll('.exp-stat-num').forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        if (!target) return;
        let current = 0;
        const step = Math.ceil(target / 30);
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            num.textContent = current;
        }, 40);
    });
}

function initScrollNavigation() {
    const sections = document.querySelectorAll('#home, .section, .hero');

    // Update active state across all nav elements for a given section id
    function setActiveSection(sectionId) {
        document.querySelectorAll('.primary-nav a').forEach(el => {
            const active = el.getAttribute('data-section') === sectionId;
            el.classList.toggle('active', active);
            if (active) el.setAttribute('aria-current', 'location');
            else el.removeAttribute('aria-current');
        });
        if (sectionId === 'experience') {
            triggerExpStats();
        }
    }

    if (window.scrollY < 60) setActiveSection('home');

    // Update active section on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target.dataset.navSection || entry.target.id);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        if (section.getAttribute('id')) {
            observer.observe(section);
        }
    });
}

function initHTimeline() {
    // Primary trigger is in setActiveSection (initScrollNavigation).
    // This scroll fallback handles cases where the section is already in view on load.
    function scrollFallback() {
        const statsBar = document.querySelector('.exp-stats-bar');
        if (!statsBar) return;
        const rect = statsBar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            triggerExpStats();
            window.removeEventListener('scroll', scrollFallback);
        }
    }
    window.addEventListener('scroll', scrollFallback, {
        passive: true
    });
    scrollFallback();
}

/* Timeline filter state — tracks active year and type independently */
const timelineFilterState = {
    year: 'all',
    type: 'all',
    expanded: false
};

function filterTimeline(value, filterType) {
    // Update state
    timelineFilterState[filterType] = value;

    // Update active button styles for this filter group
    const groupClass = filterType === 'type' ? '.h-filter-type' : '.h-filter-group:not(.h-filter-type)';
    document.querySelectorAll(`${groupClass} .h-filter-btn`).forEach(btn => {
        const active = btn.dataset.filter === value;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    // Apply both filters to every entry
    const entries = document.querySelectorAll('.split-entry');
    entries.forEach(entry => {
        const yearMatch = timelineFilterState.year === 'all' || entry.dataset.year === timelineFilterState.year;
        const typeMatch = timelineFilterState.type === 'all' || entry.dataset.type === timelineFilterState.type;
        const scopeMatch = timelineFilterState.expanded || timelineFilterState.year !== 'all' || timelineFilterState.type !== 'all' || Number(entry.dataset.year) >= 2025;
        entry.classList.toggle('filtered-out', !(yearMatch && typeMatch && scopeMatch));
        entry.hidden = !(yearMatch && typeMatch && scopeMatch);
    });
    const visible = [...entries].filter(entry => !entry.hidden).length;
    document.getElementById("journeyResultCount").textContent = `${visible} of ${entries.length} experiences & milestones`;
    document.getElementById("journeyEmpty").hidden = visible > 0;
    const toggle = document.getElementById('journeyEarlierToggle');
    toggle.hidden = timelineFilterState.year !== 'all' || timelineFilterState.type !== 'all';
    const earlier = [...entries].filter(entry => Number(entry.dataset.year) < 2025).length;
    setDisclosureButton(toggle, timelineFilterState.expanded ? 'Show recent chapters' : `Show ${earlier} earlier chapters`, timelineFilterState.expanded);
}

function resetJourneyFilters() {
    timelineFilterState.type = "all";
    filterTimeline("all", "year");
    filterTimeline("all", "type");
}

function showWholeJourney() {
    timelineFilterState.expanded = true;
    resetJourneyFilters();
}
function initJourneyChapters() {
    const toggle = document.getElementById('journeyEarlierToggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
        preserveDisclosurePosition(toggle, () => {
            timelineFilterState.expanded = !timelineFilterState.expanded;
            filterTimeline(timelineFilterState.year, 'year');
        });
    });
    function revealLinkedChapter() {
        const target = document.getElementById(location.hash.slice(1));
        if (!target?.matches('#journeyChapters .split-entry')) return;
        showWholeJourney();
        target.scrollIntoView({ block: 'start' });
    }
    window.addEventListener('hashchange', revealLinkedChapter);
    filterTimeline('all', 'year');
    revealLinkedChapter();
}
