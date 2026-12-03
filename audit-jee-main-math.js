



const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const folder = __dirname;
const bankPath = path.join(folder, 'jee-main-math-questions.js');
const roadmapPath = path.join(folder, 'jee-subject.html');
const errors = [];
const warnings = [];
const seenIds = new Map();

function issue(list, message) {
    list.push(message);
}

function loadBank() {
    const source = fs.readFileSync(bankPath, 'utf8');
    return vm.runInNewContext(
        source + '\n;jeeMainMathQuestions;',
        {},
        { filename: bankPath, timeout: 5000 }
    );
}

function loadMathRoadmap() {
    const html = fs.readFileSync(roadmapPath, 'utf8');
    const start = html.search(/\bmathematics\s*:\s*\{/);

    if (start < 0) return null;

    const end = html.indexOf('\n            physics:', start);
    const section = html.slice(start, end < 0 ? undefined : end);

    const matches = [
        ...section.matchAll(/"([^"]+)"\s*:\s*\[([\s\S]*?)\]/g)
    ];

    return matches.flatMap((match) =>
        [...match[2].matchAll(/"([^"]+)"/g)].map((item) => item[1])
    );
}

let bank;

try {
    bank = loadBank();
} catch (error) {
    console.error('Cannot load question bank:', error.message);
    process.exit(1);
}

if (!bank || typeof bank !== 'object' || Array.isArray(bank)) {
    console.error('Question bank is not an object.');
    process.exit(1);
}

let practiceTotal = 0;
let testTotal = 0;
const chapters = Object.keys(bank);

for (const chapter of chapters) {
    const data = bank[chapter];

    if (!data || typeof data !== 'object') {
        issue(errors, `${chapter}: chapter data is invalid`);
        continue;
    }

    for (const mode of ['practice', 'test']) {
        const questions = data[mode];

        if (!Array.isArray(questions)) {
            issue(errors, `${chapter}: ${mode} must be an array`);
            continue;
        }

        if (mode === 'practice') {
            practiceTotal += questions.length;
        } else {
            testTotal += questions.length;
        }

        const expected = mode === 'practice' ? 9 : 6;

        if (questions.length !== expected) {
            issue(
                warnings,
                `${chapter}: ${mode} has ${questions.length} questions (expected ${expected})`
            );
        }

        questions.forEach((q, index) => {
            const where = `${chapter} / ${mode} / question ${index + 1}`;

            if (!q || typeof q !== 'object') {
                issue(errors, `${where}: question is invalid`);
                return;
            }

            for (const field of [
                'id',
                'topic',
                'difficulty',
                'question',
                'explanation'
            ]) {
                if (typeof q[field] !== 'string' || !q[field].trim()) {
                    issue(errors, `${where}: missing or empty ${field}`);
                }
            }

            if (typeof q.id === 'string' && q.id.trim()) {
                if (seenIds.has(q.id)) {
                    issue(
                        errors,
                        `${where}: duplicate ID ${q.id} (also at ${seenIds.get(q.id)})`
                    );
                } else {
                    seenIds.set(q.id, where);
                }
            }

            if (!Array.isArray(q.options) || q.options.length !== 4) {
                issue(errors, `${where}: expected exactly 4 answer options`);
            } else {
                if (
                    q.options.some(
                        (option) => typeof option !== 'string' || !option.trim()
                    )
                ) {
                    issue(errors, `${where}: an answer option is empty`);
                }

                const normalized = q.options.map((option) =>
                    typeof option === 'string'
                        ? option.trim().toLowerCase()
                        : ''
                );

                if (new Set(normalized).size !== 4) {
                    issue(warnings, `${where}: repeated answer options`);
                }
            }

            if (
                !Number.isInteger(q.answer) ||
                q.answer < 0 ||
                q.answer > 3
            ) {
                issue(
                    errors,
                    `${where}: answer index must be 0, 1, 2, or 3`
                );
            }
        });
    }
}

let roadmap = null;

try {
    roadmap = loadMathRoadmap();
} catch (error) {
    issue(warnings, `Could not read roadmap: ${error.message}`);
}

if (!roadmap || !roadmap.length) {
    issue(
        warnings,
        'Could not extract Mathematics roadmap; check chapter names manually'
    );
} else {
    for (const name of roadmap) {
        if (!Object.hasOwn(bank, name)) {
            issue(
                errors,
                `Roadmap chapter has no question bank: ${name}`
            );
        }
    }

    for (const name of chapters) {
        if (!roadmap.includes(name)) {
            issue(
                warnings,
                `Question-bank chapter is not in roadmap: ${name}`
            );
        }
    }
}

console.log('\n=== BUILDBRIGHT JEE MAIN MATHEMATICS AUDIT ===');
console.log(`Chapters in bank: ${chapters.length}`);
console.log(`Practice questions: ${practiceTotal}`);
console.log(`Test questions: ${testTotal}`);
console.log(`Total questions: ${practiceTotal + testTotal}`);
console.log(
    `Roadmap chapters found: ${roadmap ? roadmap.length : 'Not found'}`
);
console.log(`Structural errors: ${errors.length}`);
console.log(`Warnings: ${warnings.length}`);

console.log('\nERRORS');
console.log(
    errors.length
        ? errors.map((s) => `- ${s}`).join('\n')
        : 'None'
);

console.log('\nWARNINGS');
console.log(
    warnings.length
        ? warnings.map((s) => `- ${s}`).join('\n')
        : 'None'
);

console.log(
    '\nNote: This audit checks structure and chapter matching, not mathematical correctness.'
);

process.exitCode = errors.length ? 1 : 0;
