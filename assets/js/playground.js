// Interactive Lab: pure sample-data helpers first, followed by browser-only UI wiring.
// The CommonJS export allows calculation checks without a DOM or build dependencies.
(function () {
    'use strict';
    const games = [
        { name:'Neon Runner', genre:'Platformer', players:240, minutes:18 },
        { name:'Pixel Peaks', genre:'Platformer', players:180, minutes:24 },
        { name:'Starbound Quest', genre:'RPG', players:160, minutes:52 },
        { name:'Forest Legends', genre:'RPG', players:120, minutes:46 },
        { name:'Logic Loop', genre:'Puzzle', players:210, minutes:16 },
        { name:'Circuit Breaker', genre:'Puzzle', players:150, minutes:22 }
    ];
    function selectRecords(dataset, genre) {
        return games.map((game, index) => ({ ...game,
            players:dataset === 'weekday' ? Math.round(game.players * [0.6,0.7,0.5,0.65,0.9,0.8][index]) : game.players,
            minutes:dataset === 'weekday' ? Math.round(game.minutes * 0.7) : game.minutes
        })).filter(game => genre === 'all' || game.genre === genre);
    }
    function summarize(records) {
        const players = records.reduce((sum, game) => sum + game.players, 0);
        return { count:records.length, players, minutes:players ? Math.round(records.reduce((sum, game) => sum + game.players * game.minutes, 0) / players) : 0 };
    }
    const puzzles = [
        { title:'The score that keeps growing.', prompt:'You expect a total score of 125, but the result is "10025". What needs to change?', code:'const score = 100;\nconst bonus = "25";\nconst total = score + bonus;\nconsole.log(total); // "10025"', choices:['Convert the bonus to a number before adding.','Use score - bonus instead.','Convert score to a string too.'], answer:0, explanation:'The + operator joins strings when one operand is a string. Use score + Number(bonus) to add two numbers and get 125.' },
        { title:'One step too far.', prompt:'The last line prints undefined after the three player names. Where is the bug?', code:'const players = ["Ari", "Jo", "Sam"];\nfor (let i = 0; i <= players.length; i++) {\n  console.log(players[i]);\n}', choices:['Start i at 1.','Use i < players.length as the condition.','Increase i by 2 each time.'], answer:1, explanation:'Array indexes start at 0. Three players have indexes 0, 1, and 2. Using < stops before index 3, which does not exist.' },
        { title:'The missing return.', prompt:'You expect [20, 40, 60], but get an array of undefined values. How would you fix this?', code:'const points = [10, 20, 30];\nconst doubled = points.map(point => {\n  point * 2;\n});', choices:['Replace map with forEach.','Change point * 2 to point + 2.','Return point * 2 from the callback.'], answer:2, explanation:'An arrow function with braces needs an explicit return. Use return point * 2; or remove the braces: points.map(point => point * 2).' }
    ];
    if (typeof module !== 'undefined' && module.exports) module.exports = { selectRecords, summarize, puzzles };
    if (typeof document === 'undefined') return;
    document.addEventListener('DOMContentLoaded', () => {
        const get = id => document.getElementById(id);
        const dataset = get('labDataset'), genre = get('labGenre'), metric = get('labMetric');
        const reduced = matchMedia('(prefers-reduced-motion: reduce)');
        const animations = new Map();
        // Replace in-flight motion per element so rapid filter changes stay responsive.
        function animate(element, frames, delay = 0) {
            animations.get(element)?.cancel();
            if (reduced.matches || document.documentElement.classList.contains('motion-paused') || !element.animate) return;
            const motion = element.animate(frames, { duration:480, delay, easing:'cubic-bezier(.2,.8,.2,1)' });
            animations.set(element, motion);
            motion.finished.catch(() => {}).finally(() => { if (animations.get(element) === motion) animations.delete(element); });
        }
        function stopMotion() {
            if (reduced.matches || document.documentElement.classList.contains('motion-paused')) {
                animations.forEach(motion => motion.cancel()); animations.clear();
            }
        }
        reduced.addEventListener('change', stopMotion);
        new MutationObserver(stopMotion).observe(document.documentElement, { attributes:true, attributeFilter:['class'] });
        const reveal = element => animate(element, [{ opacity:.35, transform:'translateY(8px)' }, { opacity:1, transform:'translateY(0)' }]);
        const rows = new Map();
        // Retain chart rows across filters so widths interpolate from the visible state.
        function render() {
            const records = selectRecords(dataset.value, genre.value);
            const stats = summarize(records), key = metric.value;
            get('labGames').textContent = stats.count;
            get('labPlayers').textContent = stats.players.toLocaleString();
            get('labMinutes').textContent = stats.minutes + ' min';
            const max = Math.max(...records.map(game => game[key]), 1);
            const chart = get('labChart');
            const visibleBefore = new Set([...rows].filter(([, parts]) => !parts.row.hidden).map(([name]) => name));
            rows.forEach(({ row }) => { row.hidden = !records.some(game => game.name === row.dataset.game); });
            records.forEach((game, index) => {
                let parts = rows.get(game.name);
                const entering = !visibleBefore.has(game.name);
                if (!parts) {
                const row = document.createElement('div'); row.className = 'lab-chart-row'; row.dataset.game = game.name;
                const label = document.createElement('span'); label.className = 'lab-chart-label'; label.textContent = game.name;
                const track = document.createElement('div'); track.className = 'lab-chart-track';
                const fill = document.createElement('div'); fill.className = 'lab-chart-fill'; track.append(fill);
                const value = document.createElement('span'); value.className = 'lab-chart-value';
                row.append(label, track, value); chart.append(row);
                parts = { row, fill, value }; rows.set(game.name, parts);
                }
                const { row, fill, value } = parts;
                const previousWidth = entering ? '0px' : fill.getBoundingClientRect().width + 'px';
                row.hidden = false;
                const nextWidth = (game[key] / max * 100) + '%';
                fill.style.setProperty('--bar-width', nextWidth);
                value.textContent = game[key] + (key === 'minutes' ? ' min' : '');
                animate(fill, [{ width:previousWidth }, { width:nextWidth }], index * 35);
                if (entering) reveal(row);
            });
            ['labGames','labPlayers','labMinutes'].forEach(id => reveal(get(id)));
            chart.setAttribute('aria-label', `${metric.selectedOptions[0].textContent}: ` + records.map(game => `${game.name}: ${game[key]}${key === 'minutes' ? ' minutes' : ' players'}`).join('; '));
            const leader = records.reduce((best, game) => game[key] > best[key] ? game : best, records[0]);
            get('labInsight').textContent = `${leader.name} leads this view with ${leader[key]} ${key === 'minutes' ? 'minutes per session' : 'players'}. The chart uses a relative scale within this view. All records are fictional; these are demo insights, not real game performance.`;
            reveal(get('labInsight'));
            get('labTableBody').replaceChildren(...records.map(game => {
                const row = document.createElement('tr');
                [game.name,game.genre,game.players,game.minutes].forEach(value => { const cell = document.createElement('td'); cell.textContent = value; row.append(cell); });
                return row;
            }));
        }
        [dataset,genre,metric].forEach(control => control.addEventListener('change', render));
        get('labReset').addEventListener('click', () => { dataset.value = 'weekend'; genre.value = 'all'; metric.value = 'players'; render(); });
        render();
        let current = 0; const solved = new Set(), revealed = new Set();
        // Sets prevent repeated points; revealing a fix makes that puzzle unscored.
        function showPuzzle(focus = false) {
            const puzzle = puzzles[current];
            get('debugTitle').textContent = puzzle.title; get('debugPrompt').textContent = puzzle.prompt;
            get('debugCode').textContent = puzzle.code; get('debugProgress').textContent = `PUZZLE ${current + 1} / ${puzzles.length}`;
            get('debugChoices').replaceChildren();
            const legend = document.createElement('legend'); legend.textContent = 'Choose the fix'; get('debugChoices').append(legend);
            puzzle.choices.forEach((choice, index) => {
                const label = document.createElement('label'); label.className = 'debug-choice';
                const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'debug-answer'; radio.value = index;
                const text = document.createElement('span'); text.textContent = choice; label.append(radio,text); get('debugChoices').append(label);
            });
            get('debugFeedback').textContent = ''; get('debugFeedback').removeAttribute('data-result');
            get('debugScore').textContent = `${solved.size} / ${puzzles.length} solved`;
            get('debugNext').textContent = current === puzzles.length - 1 ? 'Back to first puzzle' : 'Next puzzle';
            if (focus) { get('debugTitle').setAttribute('tabindex','-1'); get('debugTitle').focus({ preventScroll:true }); }
            reveal(get('debugCode'));
            [...get('debugChoices').querySelectorAll('.debug-choice')].forEach((choice, index) => {
                animate(choice, [{ opacity:.4, transform:'translateX(10px)' }, { opacity:1, transform:'translateX(0)' }], index * 55);
            });
        }
        get('debugCheck').addEventListener('click', () => {
            const selected = document.querySelector('input[name="debug-answer"]:checked');
            const feedback = get('debugFeedback'), puzzle = puzzles[current];
            if (!selected) { feedback.dataset.result = 'hint'; feedback.textContent = 'Choose an answer first, then check your fix.'; reveal(feedback); return; }
            if (Number(selected.value) === puzzle.answer) {
                if (!revealed.has(current)) solved.add(current);
                feedback.dataset.result = 'correct'; feedback.textContent = (revealed.has(current) ? 'That’s the fix. ' : 'You caught it! ') + puzzle.explanation;
                get('debugScore').textContent = `${solved.size} / ${puzzles.length} solved`;
            } else { feedback.dataset.result = 'retry'; feedback.textContent = 'That change won’t produce the expected result. Read the output and try another fix, or reveal the explanation.'; }
            reveal(feedback);
            if (feedback.dataset.result === 'correct') animate(get('debugScore'), [{ transform:'scale(1)' }, { transform:'scale(1.06)', offset:.4 }, { transform:'scale(1)' }]);
        });
        get('debugReveal').addEventListener('click', () => {
            revealed.add(current); const puzzle = puzzles[current];
            get('debugFeedback').dataset.result = 'hint';
            get('debugFeedback').textContent = `The fix: ${puzzle.choices[puzzle.answer]} ${puzzle.explanation} Revealed answers don’t add to your solved count.`;
            reveal(get('debugFeedback'));
        });
        get('debugNext').addEventListener('click', () => { current = (current + 1) % puzzles.length; showPuzzle(true); });
        showPuzzle();
    });
})();
