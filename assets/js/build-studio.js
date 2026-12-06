/* Portfolio studio: local, illustrative experiments; no external services. */
(() => {
    'use strict';
    function cleanRecords(records) {
        const seen = new Set();
        return records.filter(row => {
            const name = row.name.trim();
            if (!name || String(row.score).trim() === '' || !Number.isFinite(Number(row.score)) || Number(row.score) < 0 || seen.has(name)) return false;
            seen.add(name); return true;
        }).map(row => ({ name:row.name.trim(), score:Number(row.score) }));
    }
    if (typeof module !== 'undefined') module.exports = { cleanRecords };
    if (typeof document === 'undefined') return;
    document.addEventListener('DOMContentLoaded', () => {
        const studio = document.getElementById('build-studio');
        if (!studio) return;
        const get = id => document.getElementById(id);
        const tabs = [...studio.querySelectorAll('[role="tab"]')];
        function selectTab(button) {
            tabs.forEach(tab => {
                const active = tab === button;
                tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
                get(tab.getAttribute('aria-controls')).hidden = !active;
            });
            if (button.dataset.studio === 'history') loadHistory();
        }
        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => selectTab(tab));
            tab.addEventListener('keydown', event => {
                let next;
                if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
                if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
                if (event.key === 'Home') next = 0;
                if (event.key === 'End') next = tabs.length - 1;
                if (next !== undefined) { event.preventDefault(); selectTab(tabs[next]); tabs[next].focus(); }
            });
        });
        const good = [{name:'Ari',score:42},{name:'Jo',score:58},{name:'Sam',score:76}];
        const dirty = [...good, {name:'Jo',score:58},{name:'',score:20},{name:'Lee',score:'oops'},{name:'Kai',score:-8}];
        studio.querySelectorAll('[data-fault]').forEach(button => button.addEventListener('click', () => {
            const fault = button.dataset.fault;
            studio.querySelectorAll('[data-fault]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            const records = cleanRecords(fault === 'dirty' ? dirty : good);
            get('faultOutput').textContent = JSON.stringify(records, null, 2);
            const messages = {
                dirty:'7 records received → 3 accepted. Duplicate names, blank names, invalid scores, and negative scores are rejected before the summary is built.',
                offline:'Simulated API unavailable → using the three bundled sample records. A visible fallback preserves a useful view without claiming it is live.',
                empty:'Blank submission → blocked. A name is required; the existing records stay intact.',
                reset:'Healthy state → 3 sample records ready. Choose a fault to inspect the recovery.'
            };
            get('faultStatus').textContent = messages[fault];
        }));
        const missions = [
            { title:'01 / Investigate', text:'A job seeker has applications spread across notes and tabs. What should a tracker help them do first?', choices:['Organize applications and their status','Add a decorative leaderboard'], answer:0, explanation:'A clear application workflow addresses the central problem described by PipelineTrack.' },
            { title:'02 / Choose an approach', text:'A new application has no company name. How should this demonstration handle it?', choices:['Save it silently','Explain the missing field before saving'], answer:1, explanation:'Validation makes the problem actionable before incomplete data enters the workflow. This is a design exercise, not a claim about the live app’s internals.' },
            { title:'03 / Reveal the build', text:'Which evidence would help you evaluate the actual project?', choices:['A live workflow and its source','An unexplained success percentage'], answer:0, explanation:'PipelineTrack brings job application information and data views into one place. Open the real demo below to explore its implementation.' }
        ];
        let step = 0, answered = false;
        function mission() {
            answered = false; const item = missions[step];
            get('missionStep').textContent = item.title; get('missionPrompt').textContent = item.text;
            get('missionFeedback').textContent = ''; get('missionNext').hidden = true;
            get('missionChoices').replaceChildren(...item.choices.map((text, index) => {
                const button = document.createElement('button'); button.type = 'button'; button.textContent = text;
                button.addEventListener('click', () => {
                    if (answered) return;
                    if (index !== item.answer) { get('missionFeedback').textContent = 'Consider the user’s immediate need and the evidence available. Try the other approach.'; return; }
                    answered = true; get('missionFeedback').textContent = item.explanation;
                    get('missionNext').hidden = false; get('missionNext').textContent = step === 2 ? 'Play again' : 'Next chapter →';
                }); return button;
            }));
        }
        get('missionNext').addEventListener('click', () => { step = (step + 1) % missions.length; mission(); get('missionPrompt').focus(); }); mission();
        let historyLoaded = false;
        let archiveVersion = null;
        let archiveTimer;
        const archiveStatus = document.createElement('p');
        archiveStatus.id = 'archiveLoadStatus';
        archiveStatus.setAttribute('role', 'status');
        archiveStatus.textContent = 'Scroll or swipe inside the archive preview to explore the full page. Set the comparison slider to 0% for an unobstructed view.';
        get('historyStage').before(archiveStatus);
        get('archiveFrame').addEventListener('load', () => {
            if (!archiveVersion) return;
            clearTimeout(archiveTimer);
            get('archiveFrame').setAttribute('aria-busy', 'false');
            archiveStatus.textContent = 'Preview loaded. Scroll or swipe inside it to explore; you can also focus it with Tab and use the arrow or Page Down keys.';
        });
        function requestArchive(version) {
            if (archiveVersion === version) return;
            archiveVersion = version;
            clearTimeout(archiveTimer);
            get('archiveFrame').setAttribute('aria-busy', 'true');
            archiveStatus.textContent = 'Loading version ' + version.replace('_', '.') + '…';
            get('archiveFrame').src = 'Ver_' + version + '/index.html';
            archiveTimer = setTimeout(() => {
                archiveStatus.textContent = 'This archive is still loading external resources. You can scroll any visible content now, or use “Open selected archive” below.';
            }, 10000);
        }
        function loadHistory() {
            if (historyLoaded) return; historyLoaded = true;
            requestArchive(get('historyVersion').value);
            // Full-page static snapshot: remove scripts and nested frames to prevent
            // recursive previews while preserving native scrolling and disclosures.
            const snapshot = document.body.cloneNode(true);
            snapshot.querySelectorAll('script, iframe, dialog, .modal, .interface-dock').forEach(el => el.remove());
            snapshot.classList.remove('interface-modal-open');
            const previewHead = document.createElement('head');
            const base = document.createElement('base');
            base.href = new URL('.', location.href).href;
            const viewport = document.createElement('meta');
            viewport.name = 'viewport'; viewport.content = 'width=device-width, initial-scale=1';
            // Keep the same stylesheet order, including Google Fonts and icons.
            // Loading main.css alone loses the typography and icon glyphs.
            const stylesheets = [...document.head.querySelectorAll('link[rel="stylesheet"], style')].map(el => el.cloneNode(true));
            const previewStyles = document.createElement('link');
            previewStyles.rel = 'stylesheet'; previewStyles.href = 'assets/css/history-preview.css';
            previewHead.append(viewport, base, ...stylesheets, previewStyles);
            get('todayFrame').srcdoc = '<!doctype html><html lang="en" data-theme="' + document.documentElement.dataset.theme + '">' + previewHead.outerHTML + snapshot.outerHTML + '</html>';
        }
        function selectVersion(version) {
            get('historyVersion').value = version;
            requestArchive(version);
            get('archiveOpen').href = 'Ver_' + version + '/index.html';
            get('archiveLabel').textContent = 'ARCHIVE / V' + version.replace('_', '.');
            get('historyReveal').value = '0';
            get('historyStage').style.setProperty('--reveal', '0%');
            get('historyAmount').textContent = '0% current design — full archive';
            studio.querySelectorAll('[data-history-version]').forEach(link => {
                if (link.dataset.historyVersion === version) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }
        get('historyVersion').addEventListener('change', event => selectVersion(event.target.value));
        studio.querySelectorAll('[data-history-version]').forEach(link => link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            get('historyVersion').value = link.dataset.historyVersion;
            selectTab(tabs.find(tab => tab.dataset.studio === 'history'));
            selectVersion(link.dataset.historyVersion);
            get('studio-history').focus({ preventScroll:true });
            get('studio-history').scrollIntoView({ block:'start', behavior:'instant' });
        }));
        // Warm the selected preview shortly before the studio enters the viewport.
        // The archive stays cached in its frame when visitors switch studio tabs.
        if (typeof IntersectionObserver !== 'undefined') {
            const historyObserver = new IntersectionObserver(entries => {
                if (entries.some(entry => entry.isIntersecting)) { loadHistory(); historyObserver.disconnect(); }
            }, { rootMargin:'600px' });
            historyObserver.observe(studio);
        }
        get('historyReveal').addEventListener('input', event => {
            get('historyStage').style.setProperty('--reveal', event.target.value + '%');
            get('historyAmount').textContent = event.target.value + '% current design';
        });
        const evidence = {
            all:'All six fictional records: A = 120 / 1,000 visits (12%); B = 120 / 2,000 (6%). Equal sign-ups hide different conversion rates.',
            A:'Campaign A: 1,000 visits and 120 sign-ups. Conversion = 120 ÷ 1,000 × 100 = 12%.',
            B:'Campaign B: 2,000 visits and 120 sign-ups. Conversion = 120 ÷ 2,000 × 100 = 6%.'
        };
        get('detectiveFilter').addEventListener('change', event => {
            const value = event.target.value;
            studio.querySelectorAll('[data-campaign]').forEach(row => { row.hidden = value !== 'all' && row.dataset.campaign !== value; });
            get('detectiveEvidence').textContent = evidence[value];
        });
        get('detectiveForm').addEventListener('submit', event => {
            event.preventDefault(); const value = new FormData(event.target).get('conclusion');
            get('detectiveAnswer').textContent = value === 'A' ? 'Case solved. A converts 12% of visits, twice B’s 6%. Both produce 120 sign-ups. This sample shows association; it does not establish why A converts better.' : 'Look at sign-ups divided by visits, rather than sign-ups alone. Filter each campaign and compare its conversion rate.';
        });
        get('detectiveReset').addEventListener('click', () => {
            get('detectiveForm').reset(); get('detectiveFilter').value = 'all';
            studio.querySelectorAll('[data-campaign]').forEach(row => { row.hidden = false; });
            get('detectiveEvidence').textContent = evidence.all; get('detectiveAnswer').textContent = '';
        });
        const nodes = [
            ['01 / Input','The visitor chooses a dataset or submits a value. Browser events capture that intent.'],
            ['02 / Validate','The demonstration checks required fields and numeric values. Invalid records never enter the clean result.'],
            ['03 / Transform','Local JavaScript filters records and calculates summaries. The sample stays in this browser; there is no database or API request.'],
            ['04 / Render','The result is written into the page. Text feedback explains the outcome to sighted visitors and assistive technology.']
        ];
        let node = 0;
        function showNode(index) {
            node = index; studio.querySelectorAll('[data-flow-node]').forEach((button, i) => button.setAttribute('aria-pressed', String(i === node)));
            get('flowTitle').textContent = nodes[node][0]; get('flowDescription').textContent = nodes[node][1];
            get('flowProgress').textContent = 'Step ' + (node + 1) + ' of 4';
        }
        studio.querySelectorAll('[data-flow-node]').forEach((button, index) => button.addEventListener('click', () => showNode(index)));
        get('flowNext').addEventListener('click', () => showNode((node + 1) % nodes.length)); showNode(0);
    });
})();
