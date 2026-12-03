/* BuildBright — Course Mathematics Question Routing */

function getJeeCourseQuestions(subject, chapter, mode, exam) {
    if (subject !== "mathematics") {
        return getJeeQuestions(subject, chapter, mode);
    }

    const normalizedExam = String(exam || "main").toLowerCase();

    const bank = normalizedExam === "advanced"
        ? (typeof jeeAdvancedMathQuestions !== "undefined"
            ? jeeAdvancedMathQuestions : {})
        : (typeof jeeMainMathQuestions !== "undefined"
            ? jeeMainMathQuestions : {});

    const chapterData = bank[chapter];

    if (!chapterData || !Array.isArray(chapterData[mode])) {
        return [];
    }

    return chapterData[mode].filter(q =>
        q &&
        typeof q.question === "string" &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        Number.isInteger(q.answer) &&
        q.answer >= 0 &&
        q.answer < 4
    );
}
