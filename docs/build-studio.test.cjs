const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { cleanRecords } = require('../assets/js/build-studio.js');
test('cleaning rejects malformed scores and duplicate normalized names without mutating input', () => {
    const records = [{name:' Ari ',score:'42'}, {name:'Ari',score:70}, {name:'',score:12}, {name:'Jo',score:'oops'}, {name:'Sam',score:-1}, {name:'Lee',score:''}, {name:'Kai',score:0}, {name:'Mo',score:Infinity}];
    const snapshot = structuredClone(records);
    assert.deepEqual(cleanRecords(records), [{name:'Ari',score:42},{name:'Kai',score:0}]);
    assert.deepEqual(records, snapshot);
    assert.deepEqual(cleanRecords([]), []);
});
test('current and archived CSS imports resolve on disk', () => {
    const root = path.resolve(__dirname, '..');
    const visited = new Set();
    function checkStylesheet(file) {
        if (visited.has(file)) return;
        visited.add(file);
        assert.ok(fs.existsSync(file), `Missing stylesheet: ${path.relative(root, file)}`);
        const css = fs.readFileSync(file, 'utf8');
        for (const match of css.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/g)) {
            if (!/^(https?:|data:|\/\/)/.test(match[1])) checkStylesheet(path.resolve(path.dirname(file), match[1]));
        }
    }
    for (const folder of ['.', 'Ver_1','Ver_2','Ver_3','Ver_4','Ver_4_1','Ver_5','Ver_6','Ver_7','Ver_8','Ver_9']) checkStylesheet(path.resolve(root, folder, 'main.css'));
    checkStylesheet(path.resolve(root, 'assets/css/history-preview.css'));
});
test('studio references resolve, with unique IDs and all ten real archives', () => {
    const root = path.resolve(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs');
    for (const match of html.matchAll(/aria-controls="(studio-[^"]+)"/g)) assert.ok(ids.includes(match[1]));
    const script = fs.readFileSync(path.join(root, 'assets/js/build-studio.js'), 'utf8');
    for (const match of script.matchAll(/(?<!\.)\bget\('([^']+)'\)/g)) assert.ok(ids.includes(match[1]), match[1]);
    for (const version of ['1','2','3','4','4_1','5','6','7','8','9']) assert.ok(fs.existsSync(path.join(root, `Ver_${version}`, 'index.html')));
    for (const match of html.matchAll(/(?:src|href)="(assets\/[^"#]+)"/g)) assert.ok(fs.existsSync(path.join(root, match[1])), match[1]);
});
