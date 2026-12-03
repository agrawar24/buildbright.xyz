



/* ==========================================
   BUILDBRIGHT — JEE MAIN MATHEMATICS
   Chapter Practice and Tests
   ========================================== */

const jeeMainMathQuestions = {

    "Quadratic Equations": {

        practice: [
            {
                id: "main-math-qe-p01",
                topic: "Roots of Quadratic Equations",
                difficulty: "Foundation",
                question: "Find the roots of x² - 7x + 12 = 0.",
                options: [
                    "2 and 6",
                    "3 and 4",
                    "-3 and -4",
                    "1 and 12"
                ],
                answer: 1,
                explanation: "Factor the equation: (x - 3)(x - 4) = 0. Therefore, the roots are 3 and 4."
            },
            {
                id: "main-math-qe-p02",
                topic: "Discriminant",
                difficulty: "Foundation",
                question: "For what value of k does x² - 6x + k = 0 have equal roots?",
                options: ["6", "9", "12", "18"],
                answer: 1,
                explanation: "Equal roots require D = b² - 4ac = 0. Thus 36 - 4k = 0, giving k = 9."
            },
            {
                id: "main-math-qe-p03",
                topic: "Sum and Product of Roots",
                difficulty: "Foundation",
                question: "If α and β are roots of 2x² - 5x + 3 = 0, find α + β.",
                options: ["3/2", "5/2", "-5/2", "2/5"],
                answer: 1,
                explanation: "For ax² + bx + c = 0, the sum of roots is -b/a. Therefore α + β = 5/2."
            },
            {
                id: "main-math-qe-p04",
                topic: "Nature of Roots",
                difficulty: "Medium",
                question: "What is the nature of the roots of 3x² - 4x + 2 = 0?",
                options: [
                    "Real and distinct",
                    "Real and equal",
                    "Non-real complex conjugates",
                    "One real root only"
                ],
                answer: 2,
                explanation: "D = (-4)² - 4(3)(2) = -8. Since D is negative, the roots are non-real complex conjugates."
            },
            {
                id: "main-math-qe-p05",
                topic: "Quadratic Equations",
                difficulty: "Medium",
                question: "If one root of x² - kx + 12 = 0 is 3, find k.",
                options: ["4", "5", "7", "9"],
                answer: 2,
                explanation: "Substitute x = 3: 9 - 3k + 12 = 0. Hence 3k = 21 and k = 7."
            },
            {
                id: "main-math-qe-p06",
                topic: "Transformation of Roots",
                difficulty: "Medium",
                question: "If α and β are roots of x² - 3x + 1 = 0, find α² + β².",
                options: ["5", "7", "9", "11"],
                answer: 1,
                explanation: "α + β = 3 and αβ = 1. Therefore α² + β² = (α + β)² - 2αβ = 9 - 2 = 7."
            },
            {
                id: "main-math-qe-p07",
                topic: "Parameter-Based Equations",
                difficulty: "Medium",
                question: "For what value of m does x² + (m - 2)x + 1 = 0 have equal roots?",
                options: ["0 only", "4 only", "0 or 4", "2 only"],
                answer: 2,
                explanation: "D = (m - 2)² - 4 = 0. Thus m - 2 = ±2, giving m = 0 or 4."
            },
            {
                id: "main-math-qe-p08",
                topic: "Quadratic Roots",
                difficulty: "Hard",
                question: "If α and β are roots of x² - 4x + 1 = 0, find α³ + β³.",
                options: ["48", "52", "56", "60"],
                answer: 1,
                explanation: "α + β = 4 and αβ = 1. Using α³ + β³ = (α + β)³ - 3αβ(α + β), we get 64 - 12 = 52."
            },
            {
                id: "main-math-qe-p09",
                topic: "Quadratic Equations",
                difficulty: "Hard",
                question: "If the roots of x² - 5x + k = 0 differ by 3, find k.",
                options: ["3", "4", "5", "6"],
                answer: 1,
                explanation: "The roots have sum 5 and difference 3, so they are 4 and 1. Their product is k = 4."
            }
        ],

        test: [
            {
                id: "main-math-qe-t01",
                topic: "Roots",
                difficulty: "Foundation",
                question: "Solve x² - 9x + 20 = 0.",
                options: [
                    "2 and 10",
                    "4 and 5",
                    "-4 and -5",
                    "1 and 20"
                ],
                answer: 1,
                explanation: "(x - 4)(x - 5) = 0, so the roots are 4 and 5."
            },
            {
                id: "main-math-qe-t02",
                topic: "Discriminant",
                difficulty: "Foundation",
                question: "Find the discriminant of 2x² + 3x - 2 = 0.",
                options: ["9", "16", "25", "49"],
                answer: 2,
                explanation: "D = b² - 4ac = 3² - 4(2)(-2) = 9 + 16 = 25."
            },
            {
                id: "main-math-qe-t03",
                topic: "Product of Roots",
                difficulty: "Medium",
                question: "Find the product of the roots of 5x² - 7x + 2 = 0.",
                options: ["2/5", "7/5", "-7/5", "5/2"],
                answer: 0,
                explanation: "The product of roots is c/a = 2/5."
            },
            {
                id: "main-math-qe-t04",
                topic: "Equal Roots",
                difficulty: "Medium",
                question: "For what value of k does 4x² + 4x + k = 0 have equal roots?",
                options: ["1", "2", "3", "4"],
                answer: 0,
                explanation: "Equal roots require D = 0. Thus 16 - 16k = 0, giving k = 1."
            },
            {
                id: "main-math-qe-t05",
                topic: "Root Relationships",
                difficulty: "Hard",
                question: "If α and β are roots of x² - 6x + 2 = 0, find α² + β².",
                options: ["28", "30", "32", "34"],
                answer: 2,
                explanation: "α + β = 6 and αβ = 2. Thus α² + β² = 36 - 4 = 32."
            },
            {
                id: "main-math-qe-t06",
                topic: "Quadratic Roots",
                difficulty: "Hard",
                question: "If α and β are roots of x² - 3x - 1 = 0, find α³ + β³.",
                options: ["27", "30", "36", "39"],
                answer: 2,
                explanation: "α + β = 3 and αβ = -1. Therefore α³ + β³ = 3³ - 3(-1)(3) = 27 + 9 = 36."
            }
        ]

    },

    "Complex Numbers": {
        practice: [
            {
                id: "main-math-cn-p01",
                topic: "Powers of i",
                difficulty: "Foundation",
                question: "Find the value of i² + i⁴.",
                options: ["0", "1", "-1", "2"],
                answer: 0,
                explanation: "Since i² = -1 and i⁴ = 1, their sum is 0."
            },
            {
                id: "main-math-cn-p02",
                topic: "Addition of Complex Numbers",
                difficulty: "Foundation",
                question: "Find (3 + 2i) + (4 - 5i).",
                options: ["7 + 7i", "7 - 3i", "-1 + 7i", "1 - 3i"],
                answer: 1,
                explanation: "Add real and imaginary parts separately: 3 + 4 = 7 and 2i - 5i = -3i."
            },
            {
                id: "main-math-cn-p03",
                topic: "Modulus",
                difficulty: "Foundation",
                question: "Find the modulus of 5 - 12i.",
                options: ["7", "12", "13", "17"],
                answer: 2,
                explanation: "The modulus is √(5² + (-12)²) = √169 = 13."
            },
            {
                id: "main-math-cn-p04",
                topic: "Complex Conjugate",
                difficulty: "Medium",
                question: "Find the product of 3 + 4i and its complex conjugate.",
                options: ["7", "12", "25", "-7"],
                answer: 2,
                explanation: "(3 + 4i)(3 - 4i) = 3² + 4² = 25."
            },
            {
                id: "main-math-cn-p05",
                topic: "Multiplication",
                difficulty: "Medium",
                question: "Simplify (2 + 3i)(1 - 2i).",
                options: ["8 - i", "8 + i", "-4 - i", "-4 + i"],
                answer: 0,
                explanation: "Expand: 2 - 4i + 3i - 6i² = 8 - i."
            },
            {
                id: "main-math-cn-p06",
                topic: "Division",
                difficulty: "Medium",
                question: "Simplify (1 + i)/(1 - i).",
                options: ["1", "-1", "i", "-i"],
                answer: 2,
                explanation: "Multiply numerator and denominator by 1 + i. The result is (1 + 2i + i²)/2 = i."
            },
            {
                id: "main-math-cn-p07",
                topic: "Argument",
                difficulty: "Medium",
                question: "Find the principal argument of -1 + i.",
                options: ["π/4", "3π/4", "-3π/4", "5π/4"],
                answer: 1,
                explanation: "The point (-1, 1) lies in quadrant II, making an angle of 3π/4 with the positive real axis."
            },
            {
                id: "main-math-cn-p08",
                topic: "Powers of i",
                difficulty: "Hard",
                question: "Find i¹⁰¹ + i¹⁰² + i¹⁰³ + i¹⁰⁴.",
                options: ["0", "1", "-1", "i"],
                answer: 0,
                explanation: "The powers repeat every four terms. The sum is i - 1 - i + 1 = 0."
            },
            {
                id: "main-math-cn-p09",
                topic: "Complex Equations",
                difficulty: "Hard",
                question: "If z = 2 + i, find z² + its complex conjugate.",
                options: ["5 + 3i", "5 + 5i", "5 - 3i", "3 + 3i"],
                answer: 0,
                explanation: "z² = (2 + i)² = 3 + 4i and the conjugate of z is 2 - i. Their sum is 5 + 3i."
            }
        ],

        test: [
            {
                id: "main-math-cn-t01",
                topic: "Powers of i",
                difficulty: "Foundation",
                question: "Find i²⁰².",
                options: ["1", "-1", "i", "-i"],
                answer: 1,
                explanation: "202 leaves remainder 2 when divided by 4. Therefore i²⁰² = i² = -1."
            },
            {
                id: "main-math-cn-t02",
                topic: "Modulus",
                difficulty: "Foundation",
                question: "Find the modulus of -8 + 6i.",
                options: ["8", "10", "14", "100"],
                answer: 1,
                explanation: "The modulus is √((-8)² + 6²) = √100 = 10."
            },
            {
                id: "main-math-cn-t03",
                topic: "Complex Conjugates",
                difficulty: "Medium",
                question: "If z = 4 - 3i, find z multiplied by its complex conjugate.",
                options: ["7", "16", "25", "49"],
                answer: 2,
                explanation: "z times its conjugate equals |z|² = 4² + (-3)² = 25."
            },
            {
                id: "main-math-cn-t04",
                topic: "Multiplication",
                difficulty: "Medium",
                question: "Simplify (1 + 2i)².",
                options: ["-3 + 4i", "3 + 4i", "-3 - 4i", "5 + 4i"],
                answer: 0,
                explanation: "(1 + 2i)² = 1 + 4i + 4i² = -3 + 4i."
            },
            {
                id: "main-math-cn-t05",
                topic: "Argument",
                difficulty: "Hard",
                question: "Find the principal argument of -1 - i.",
                options: ["π/4", "3π/4", "-3π/4", "-π/4"],
                answer: 2,
                explanation: "The point (-1, -1) is in quadrant III. Its principal argument is -3π/4."
            },
            {
                id: "main-math-cn-t06",
                topic: "Complex Equations",
                difficulty: "Hard",
                question: "If z = 1 + i, find z⁴.",
                options: ["4", "-4", "4i", "-4i"],
                answer: 1,
                explanation: "z² = (1 + i)² = 2i. Therefore z⁴ = (2i)² = -4."
            }
        ]

    },

    "Sequences and Series": {
        practice: [
            {
                id: "main-math-ss-p01",
                topic: "Arithmetic Progression",
                difficulty: "Foundation",
                question: "Find the 10th term of the AP 3, 7, 11, 15, ...",
                options: ["35", "39", "43", "47"],
                answer: 1,
                explanation: "The first term is 3 and common difference is 4. a₁₀ = 3 + 9(4) = 39."
            },
            {
                id: "main-math-ss-p02",
                topic: "Sum of an AP",
                difficulty: "Foundation",
                question: "Find the sum of the first 20 natural numbers.",
                options: ["190", "200", "210", "220"],
                answer: 2,
                explanation: "S₂₀ = 20(21)/2 = 210."
            },
            {
                id: "main-math-ss-p03",
                topic: "Geometric Progression",
                difficulty: "Foundation",
                question: "Find the 6th term of the GP 2, 6, 18, ...",
                options: ["162", "243", "486", "729"],
                answer: 2,
                explanation: "The first term is 2 and common ratio is 3. a₆ = 2 × 3⁵ = 486."
            },
            {
                id: "main-math-ss-p04",
                topic: "Arithmetic Progression",
                difficulty: "Medium",
                question: "The 5th term of an AP is 18 and its 10th term is 33. Find the common difference.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "a + 4d = 18 and a + 9d = 33. Subtracting gives 5d = 15, so d = 3."
            },
            {
                id: "main-math-ss-p05",
                topic: "Sum of a GP",
                difficulty: "Medium",
                question: "Find the sum of the first 5 terms of the GP 1, 2, 4, 8, ...",
                options: ["15", "31", "32", "63"],
                answer: 1,
                explanation: "The first five terms are 1, 2, 4, 8, and 16. Their sum is 31."
            },
            {
                id: "main-math-ss-p06",
                topic: "Arithmetic Mean",
                difficulty: "Medium",
                question: "Insert three arithmetic means between 4 and 20. What is the second inserted mean?",
                options: ["8", "10", "12", "16"],
                answer: 2,
                explanation: "The five-term AP is 4, 8, 12, 16, 20. The second inserted mean is 12."
            },
            {
                id: "main-math-ss-p07",
                topic: "Infinite Geometric Series",
                difficulty: "Medium",
                question: "Find the sum to infinity of 8 + 4 + 2 + 1 + ...",
                options: ["12", "14", "16", "18"],
                answer: 2,
                explanation: "The first term is 8 and common ratio is 1/2. S∞ = 8/(1 - 1/2) = 16."
            },
            {
                id: "main-math-ss-p08",
                topic: "Sum of an AP",
                difficulty: "Hard",
                question: "An AP has first term 5 and common difference 3. Find the sum of its first 20 terms.",
                options: ["620", "650", "670", "690"],
                answer: 2,
                explanation: "S₂₀ = 20/2 × [2(5) + 19(3)] = 10 × 67 = 670."
            },
            {
                id: "main-math-ss-p09",
                topic: "Geometric Progression",
                difficulty: "Hard",
                question: "The 3rd term of a GP is 12 and the 6th term is 96. Find its common ratio.",
                options: ["2", "3", "4", "8"],
                answer: 0,
                explanation: "Dividing ar⁵ = 96 by ar² = 12 gives r³ = 8, so r = 2."
            }
        ],

        test: [
            {
                id: "main-math-ss-t01",
                topic: "Arithmetic Progression",
                difficulty: "Foundation",
                question: "Find the 15th term of the AP 2, 5, 8, ...",
                options: ["41", "44", "47", "50"],
                answer: 1,
                explanation: "a₁₅ = 2 + 14(3) = 44."
            },
            {
                id: "main-math-ss-t02",
                topic: "Geometric Progression",
                difficulty: "Foundation",
                question: "Find the 5th term of the GP 3, 6, 12, ...",
                options: ["24", "36", "48", "96"],
                answer: 2,
                explanation: "a₅ = 3 × 2⁴ = 48."
            },
            {
                id: "main-math-ss-t03",
                topic: "Sum of Natural Numbers",
                difficulty: "Medium",
                question: "Find the sum of the first 30 positive even integers.",
                options: ["900", "930", "960", "990"],
                answer: 1,
                explanation: "The sum is 2(1 + 2 + ... + 30) = 30 × 31 = 930."
            },
            {
                id: "main-math-ss-t04",
                topic: "Infinite Geometric Series",
                difficulty: "Medium",
                question: "Find the sum to infinity of 12 + 6 + 3 + ...",
                options: ["18", "21", "24", "27"],
                answer: 2,
                explanation: "S∞ = 12/(1 - 1/2) = 24."
            },
            {
                id: "main-math-ss-t05",
                topic: "Arithmetic Progression",
                difficulty: "Hard",
                question: "If the 7th term of an AP is 25 and its 12th term is 45, find its first term.",
                options: ["1", "3", "5", "7"],
                answer: 0,
                explanation: "a + 6d = 25 and a + 11d = 45. Hence 5d = 20, d = 4, and a = 25 - 24 = 1."
            },
            {
                id: "main-math-ss-t06",
                topic: "Geometric Progression",
                difficulty: "Hard",
                question: "The sum of the first 4 terms of a GP with first term 2 and common ratio 3 is:",
                options: ["40", "60", "80", "100"],
                answer: 2,
                explanation: "S₄ = 2(3⁴ - 1)/(3 - 1) = 80."
            }
        ]

    },

    "Permutations and Combinations": {
        practice: [
            {
                id: "main-math-pc-p01",
                topic: "Fundamental Counting Principle",
                difficulty: "Foundation",
                question: "A student has 4 shirts and 3 pairs of trousers. How many different outfits can be formed?",
                options: ["7", "12", "16", "24"],
                answer: 1,
                explanation: "Each of the 4 shirts can be paired with any of the 3 trousers. Total outfits = 4 × 3 = 12."
            },
            {
                id: "main-math-pc-p02",
                topic: "Factorials",
                difficulty: "Foundation",
                question: "Find the value of 6!/4!.",
                options: ["12", "24", "30", "36"],
                answer: 2,
                explanation: "6!/4! = (6 × 5 × 4!)/4! = 30."
            },
            {
                id: "main-math-pc-p03",
                topic: "Permutations",
                difficulty: "Foundation",
                question: "How many ways can 3 students be selected and arranged in a row from 7 students?",
                options: ["35", "105", "210", "343"],
                answer: 2,
                explanation: "Order matters, so use permutations: 7P3 = 7 × 6 × 5 = 210."
            },
            {
                id: "main-math-pc-p04",
                topic: "Combinations",
                difficulty: "Medium",
                question: "How many ways can a committee of 3 students be selected from 8 students?",
                options: ["24", "48", "56", "336"],
                answer: 2,
                explanation: "Order does not matter. 8C3 = 8!/(3!5!) = 56."
            },
            {
                id: "main-math-pc-p05",
                topic: "Repeated Letters",
                difficulty: "Medium",
                question: "How many distinct arrangements can be formed using all the letters of LEVEL?",
                options: ["20", "30", "60", "120"],
                answer: 1,
                explanation: "LEVEL contains 5 letters with L repeated twice and E repeated twice. Arrangements = 5!/(2!2!) = 30."
            },
            {
                id: "main-math-pc-p06",
                topic: "Restricted Arrangements",
                difficulty: "Medium",
                question: "In how many ways can 5 different books be arranged on a shelf if two particular books must remain together?",
                options: ["24", "48", "60", "120"],
                answer: 1,
                explanation: "Treat the two books as one block. The 4 units can be arranged in 4! ways, and the books inside the block in 2! ways. Total = 4! × 2! = 48."
            },
            {
                id: "main-math-pc-p07",
                topic: "Digit Arrangements",
                difficulty: "Medium",
                question: "How many 3-digit numbers can be formed using digits 1, 2, 3, 4, 5 without repetition?",
                options: ["30", "60", "90", "125"],
                answer: 1,
                explanation: "There are 5 choices for the hundreds digit, 4 for the tens digit, and 3 for the units digit. Total = 5 × 4 × 3 = 60."
            },
            {
                id: "main-math-pc-p08",
                topic: "Committee Selection",
                difficulty: "Hard",
                question: "A committee of 4 is selected from 5 boys and 4 girls. How many committees contain exactly 2 boys and 2 girls?",
                options: ["40", "60", "80", "100"],
                answer: 1,
                explanation: "Choose 2 boys in 5C2 = 10 ways and 2 girls in 4C2 = 6 ways. Total = 10 × 6 = 60."
            },
            {
                id: "main-math-pc-p09",
                topic: "Restricted Permutations",
                difficulty: "Hard",
                question: "How many distinct arrangements of the letters of BANANA have all three A's together?",
                options: ["6", "12", "24", "60"],
                answer: 1,
                explanation: "Treat AAA as one block. Arrange the four units AAA, B, N, N. Since N repeats twice, the count is 4!/2! = 12."
            }
        ],

        test: [
            {
                id: "main-math-pc-t01",
                topic: "Permutations",
                difficulty: "Foundation",
                question: "Find the value of 5P2.",
                options: ["10", "15", "20", "25"],
                answer: 2,
                explanation: "5P2 = 5!/(5 - 2)! = 5 × 4 = 20."
            },
            {
                id: "main-math-pc-t02",
                topic: "Combinations",
                difficulty: "Foundation",
                question: "Find the value of 7C2.",
                options: ["14", "21", "28", "42"],
                answer: 1,
                explanation: "7C2 = 7!/(2!5!) = (7 × 6)/2 = 21."
            },
            {
                id: "main-math-pc-t03",
                topic: "Repeated Letters",
                difficulty: "Medium",
                question: "How many distinct arrangements are possible using all the letters of SUCCESS?",
                options: ["210", "420", "840", "1260"],
                answer: 1,
                explanation: "SUCCESS has 7 letters: S appears 3 times and C appears twice. Total = 7!/(3!2!) = 420."
            },
            {
                id: "main-math-pc-t04",
                topic: "Committee Selection",
                difficulty: "Medium",
                question: "From 6 men and 5 women, how many committees of 4 can be formed with exactly 3 men and 1 woman?",
                options: ["60", "80", "100", "120"],
                answer: 2,
                explanation: "Choose 3 men in 6C3 = 20 ways and 1 woman in 5C1 = 5 ways. Total = 100."
            },
            {
                id: "main-math-pc-t05",
                topic: "Restricted Arrangements",
                difficulty: "Hard",
                question: "In how many ways can 6 people be arranged in a row if two particular people must not sit together?",
                options: ["240", "360", "480", "600"],
                answer: 2,
                explanation: "Total arrangements = 6! = 720. Arrangements with the two together = 5! × 2! = 240. Required = 720 - 240 = 480."
            },
            {
                id: "main-math-pc-t06",
                topic: "Digit Arrangements",
                difficulty: "Hard",
                question: "How many 4-digit even numbers can be formed using digits 1, 2, 3, 4, 5, 6 without repetition?",
                options: ["120", "180", "240", "360"],
                answer: 1,
                explanation: "The units digit has 3 choices: 2, 4, or 6. The remaining three positions have 5 × 4 × 3 choices. Total = 3 × 5 × 4 × 3 = 180."
            }
        ]

    },

    "Binomial Theorem": {
        practice: [
            {
                id: "main-math-bt-p01",
                topic: "Binomial Expansion",
                difficulty: "Foundation",
                question: "Find the coefficient of x² in (1 + x)⁵.",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation: "The coefficient of x² is 5C2 = 5!/(2!3!) = 10."
            },
            {
                id: "main-math-bt-p02",
                topic: "Binomial Coefficients",
                difficulty: "Foundation",
                question: "Find the value of 7C3.",
                options: ["21", "28", "35", "42"],
                answer: 2,
                explanation: "7C3 = 7!/(3!4!) = 35."
            },
            {
                id: "main-math-bt-p03",
                topic: "Sum of Coefficients",
                difficulty: "Foundation",
                question: "Find the sum of all coefficients in (2 + x)⁴.",
                options: ["16", "64", "81", "256"],
                answer: 2,
                explanation: "Set x = 1 to obtain the sum of coefficients: (2 + 1)⁴ = 81."
            },
            {
                id: "main-math-bt-p04",
                topic: "General Term",
                difficulty: "Medium",
                question: "Find the coefficient of x³ in (1 + 2x)⁵.",
                options: ["40", "60", "80", "100"],
                answer: 2,
                explanation: "The coefficient is 5C3 × 2³ = 10 × 8 = 80."
            },
            {
                id: "main-math-bt-p05",
                topic: "Middle Term",
                difficulty: "Medium",
                question: "How many middle terms are there in the expansion of (a + b)⁷?",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The expansion has 8 terms. Since 8 is even, there are two middle terms: the 4th and 5th."
            },
            {
                id: "main-math-bt-p06",
                topic: "Binomial Expansion",
                difficulty: "Medium",
                question: "Find the coefficient of x⁴ in (2 + x)⁶.",
                options: ["30", "45", "60", "90"],
                answer: 2,
                explanation: "The coefficient is 6C4 × 2² = 15 × 4 = 60."
            },
            {
                id: "main-math-bt-p07",
                topic: "Independent Term",
                difficulty: "Medium",
                question: "Find the constant term in (x + 1/x)⁶.",
                options: ["10", "15", "20", "30"],
                answer: 2,
                explanation: "The general term is 6Cr × x^(6 - 2r). For a constant term, 6 - 2r = 0, so r = 3. Thus the term is 6C3 = 20."
            },
            {
                id: "main-math-bt-p08",
                topic: "Binomial Coefficients",
                difficulty: "Hard",
                question: "Find the coefficient of x⁵ in (1 + x)⁸.",
                options: ["28", "56", "70", "84"],
                answer: 1,
                explanation: "The coefficient is 8C5 = 8C3 = 56."
            },
            {
                id: "main-math-bt-p09",
                topic: "General Term",
                difficulty: "Hard",
                question: "Find the coefficient of x⁴ in (1 - 2x)⁶.",
                options: ["120", "160", "240", "-240"],
                answer: 2,
                explanation: "The coefficient is 6C4 × (-2)⁴ = 15 × 16 = 240."
            }
        ],

        test: [
            {
                id: "main-math-bt-t01",
                topic: "Binomial Coefficients",
                difficulty: "Foundation",
                question: "Find the coefficient of x³ in (1 + x)⁶.",
                options: ["15", "20", "30", "60"],
                answer: 1,
                explanation: "The coefficient is 6C3 = 20."
            },
            {
                id: "main-math-bt-t02",
                topic: "Sum of Coefficients",
                difficulty: "Foundation",
                question: "Find the sum of all coefficients in (1 + 2x)⁵.",
                options: ["32", "81", "243", "3125"],
                answer: 2,
                explanation: "Set x = 1. The sum is (1 + 2)⁵ = 243."
            },
            {
                id: "main-math-bt-t03",
                topic: "General Term",
                difficulty: "Medium",
                question: "Find the coefficient of x² in (3 + x)⁴.",
                options: ["18", "36", "54", "81"],
                answer: 2,
                explanation: "The coefficient is 4C2 × 3² = 6 × 9 = 54."
            },
            {
                id: "main-math-bt-t04",
                topic: "Middle Term",
                difficulty: "Medium",
                question: "Find the middle term in the expansion of (1 + x)⁶.",
                options: ["15x²", "20x³", "15x⁴", "6x⁵"],
                answer: 1,
                explanation: "There are 7 terms, so the middle term is the 4th term: 6C3 × x³ = 20x³."
            },
            {
                id: "main-math-bt-t05",
                topic: "Independent Term",
                difficulty: "Hard",
                question: "Find the constant term in (x² + 1/x)⁶.",
                options: ["10", "15", "20", "30"],
                answer: 1,
                explanation: "The general term is 6Cr × x^(12 - 3r). Setting 12 - 3r = 0 gives r = 4. The constant term is 6C4 = 15."
            },
            {
                id: "main-math-bt-t06",
                topic: "Binomial Expansion",
                difficulty: "Hard",
                question: "Find the coefficient of x⁴ in (1 - 3x)⁵.",
                options: ["-405", "135", "405", "810"],
                answer: 2,
                explanation: "The coefficient is 5C4 × (-3)⁴ = 5 × 81 = 405."
            }
        ]

    },

    "Matrices": {
        practice: [
            {
                id: "main-math-mat-p01",
                topic: "Order of a Matrix",
                difficulty: "Foundation",
                question: "A matrix has 3 rows and 4 columns. What is its order?",
                options: ["4 × 3", "3 × 4", "3 × 3", "4 × 4"],
                answer: 1,
                explanation: "The order of a matrix is rows × columns. Therefore, its order is 3 × 4."
            },
            {
                id: "main-math-mat-p02",
                topic: "Matrix Addition",
                difficulty: "Foundation",
                question: "If A = [[1, 2], [3, 4]] and B = [[2, 1], [0, 3]], find A + B.",
                options: [
                    "[[3, 3], [3, 7]]",
                    "[[2, 2], [0, 12]]",
                    "[[3, 1], [3, 7]]",
                    "[[1, 3], [3, 4]]"
                ],
                answer: 0,
                explanation: "Add corresponding elements: A + B = [[1+2, 2+1], [3+0, 4+3]] = [[3, 3], [3, 7]]."
            },
            {
                id: "main-math-mat-p03",
                topic: "Scalar Multiplication",
                difficulty: "Foundation",
                question: "If A = [[1, -2], [3, 0]], find 2A.",
                options: [
                    "[[2, -4], [6, 0]]",
                    "[[1, -4], [6, 0]]",
                    "[[2, -2], [3, 0]]",
                    "[[3, 0], [5, 2]]"
                ],
                answer: 0,
                explanation: "Multiply each element of A by 2. Therefore, 2A = [[2, -4], [6, 0]]."
            },
            {
                id: "main-math-mat-p04",
                topic: "Matrix Multiplication",
                difficulty: "Medium",
                question: "If A = [[1, 2], [3, 4]] and B = [[2, 0], [1, 2]], find the element in the first row and first column of AB.",
                options: ["2", "4", "6", "8"],
                answer: 1,
                explanation: "Multiply the first row of A by the first column of B: (1 × 2) + (2 × 1) = 4."
            },
            {
                id: "main-math-mat-p05",
                topic: "Transpose",
                difficulty: "Medium",
                question: "If A = [[1, 2, 3], [4, 5, 6]], what is the order of Aᵀ?",
                options: ["2 × 3", "3 × 2", "2 × 2", "3 × 3"],
                answer: 1,
                explanation: "Transpose interchanges rows and columns. A is 2 × 3, so Aᵀ is 3 × 2."
            },
            {
                id: "main-math-mat-p06",
                topic: "Symmetric Matrices",
                difficulty: "Medium",
                question: "Which of the following matrices is symmetric?",
                options: [
                    "[[1, 2], [3, 4]]",
                    "[[1, 3], [3, 2]]",
                    "[[0, 1], [-1, 0]]",
                    "[[2, 4], [1, 2]]"
                ],
                answer: 1,
                explanation: "A matrix is symmetric when Aᵀ = A. The matrix [[1, 3], [3, 2]] has equal off-diagonal elements."
            },
            {
                id: "main-math-mat-p07",
                topic: "Determinants",
                difficulty: "Medium",
                question: "Find the determinant of A = [[3, 2], [1, 4]].",
                options: ["8", "10", "12", "14"],
                answer: 1,
                explanation: "For a 2 × 2 matrix, determinant = ad - bc = (3 × 4) - (2 × 1) = 10."
            },
            {
                id: "main-math-mat-p08",
                topic: "Inverse Matrix",
                difficulty: "Hard",
                question: "If A = [[2, 1], [1, 1]], what is the element in the first row and first column of A⁻¹?",
                options: ["1", "2", "-1", "-2"],
                answer: 0,
                explanation: "det(A) = 2(1) - 1(1) = 1. Thus A⁻¹ = [[1, -1], [-1, 2]], whose first element is 1."
            },
            {
                id: "main-math-mat-p09",
                topic: "Matrix Properties",
                difficulty: "Hard",
                question: "If A is a square matrix satisfying A² = A, what is A called?",
                options: [
                    "Nilpotent matrix",
                    "Idempotent matrix",
                    "Skew-symmetric matrix",
                    "Singular matrix"
                ],
                answer: 1,
                explanation: "A matrix satisfying A² = A is called an idempotent matrix."
            }
        ],

        test: [
            {
                id: "main-math-mat-t01",
                topic: "Matrix Order",
                difficulty: "Foundation",
                question: "If A is a 2 × 3 matrix and B is a 3 × 4 matrix, what is the order of AB?",
                options: ["2 × 4", "3 × 3", "4 × 2", "2 × 3"],
                answer: 0,
                explanation: "The inner dimensions match (3), and the product has the outer dimensions 2 × 4."
            },
            {
                id: "main-math-mat-t02",
                topic: "Matrix Addition",
                difficulty: "Foundation",
                question: "If A = [[2, 1], [0, 3]] and B = [[1, 4], [2, 1]], find the element in the second row and second column of A + B.",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "The element in row 2, column 2 is 3 + 1 = 4."
            },
            {
                id: "main-math-mat-t03",
                topic: "Matrix Multiplication",
                difficulty: "Medium",
                question: "If A = [[1, 2], [0, 1]], find the element in the first row and second column of A².",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "A² = A × A = [[1, 4], [0, 1]]. The required element is 4."
            },
            {
                id: "main-math-mat-t04",
                topic: "Determinants",
                difficulty: "Medium",
                question: "For what value of k is the matrix [[k, 2], [8, 4]] singular?",
                options: ["2", "3", "4", "6"],
                answer: 2,
                explanation: "A singular matrix has determinant zero. Therefore 4k - 16 = 0, giving k = 4."
            },
            {
                id: "main-math-mat-t05",
                topic: "Inverse Matrix",
                difficulty: "Hard",
                question: "If A = [[3, 1], [2, 1]], find the element in the second row and first column of A⁻¹.",
                options: ["-3", "-2", "1", "2"],
                answer: 1,
                explanation: "det(A) = 3 - 2 = 1. Therefore A⁻¹ = [[1, -1], [-2, 3]]. The required element is -2."
            },
            {
                id: "main-math-mat-t06",
                topic: "Matrix Properties",
                difficulty: "Hard",
                question: "If A is a 2 × 2 matrix and det(A) = 5, find det(3A).",
                options: ["15", "30", "45", "135"],
                answer: 2,
                explanation: "For an n × n matrix, det(kA) = kⁿ det(A). Thus det(3A) = 3² × 5 = 45."
            }
        ]

    },

    "Determinants": {
        practice: [
            {
                id: "main-math-det-p01",
                topic: "Second-Order Determinants",
                difficulty: "Foundation",
                question: "Evaluate the determinant [[4, 3], [2, 5]].",
                options: ["10", "14", "16", "26"],
                answer: 1,
                explanation: "For [[a,b],[c,d]], the determinant is ad - bc. Therefore 4(5) - 3(2) = 14."
            },
            {
                id: "main-math-det-p02",
                topic: "Triangular Determinants",
                difficulty: "Foundation",
                question: "Find the determinant of [[2, 3, 1], [0, 4, 5], [0, 0, 6]].",
                options: ["12", "24", "36", "48"],
                answer: 3,
                explanation: "The determinant of a triangular matrix is the product of its diagonal entries: 2 × 4 × 6 = 48."
            },
            {
                id: "main-math-det-p03",
                topic: "Properties of Determinants",
                difficulty: "Foundation",
                question: "What is the determinant of a square matrix if two of its rows are identical?",
                options: ["0", "1", "-1", "2"],
                answer: 0,
                explanation: "A determinant is zero whenever two rows or two columns are identical."
            },
            {
                id: "main-math-det-p04",
                topic: "Minors and Cofactors",
                difficulty: "Medium",
                question: "For A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], find the cofactor C₁₂.",
                options: ["-6", "6", "-12", "12"],
                answer: 1,
                explanation: "Delete row 1 and column 2 to get [[4,6],[7,9]]. Its minor is 36 - 42 = -6. The cofactor is (-1)^(1+2) × (-6) = 6."
            },
            {
                id: "main-math-det-p05",
                topic: "Determinant Properties",
                difficulty: "Medium",
                question: "If A is a 3 × 3 matrix with det(A) = 4, find det(2A).",
                options: ["8", "16", "24", "32"],
                answer: 3,
                explanation: "For an n × n matrix, det(kA) = kⁿ det(A). Hence det(2A) = 2³ × 4 = 32."
            },
            {
                id: "main-math-det-p06",
                topic: "Third-Order Determinants",
                difficulty: "Medium",
                question: "Evaluate the determinant [[1, 2, 0], [0, 3, 1], [2, 0, 1]].",
                options: ["3", "5", "7", "9"],
                answer: 2,
                explanation: "Expand along row 1: 1(3) - 2(0 - 2) = 3 + 4 = 7."
            },
            {
                id: "main-math-det-p07",
                topic: "Adjoint of a Matrix",
                difficulty: "Medium",
                question: "Find the adjoint of A = [[2, 3], [1, 4]].",
                options: [
                    "[[4, -3], [-1, 2]]",
                    "[[2, -3], [-1, 4]]",
                    "[[4, 3], [1, 2]]",
                    "[[-4, 3], [1, -2]]"
                ],
                answer: 0,
                explanation: "For a 2 × 2 matrix [[a,b],[c,d]], adj(A) = [[d,-b],[-c,a]]. Thus adj(A) = [[4,-3],[-1,2]]."
            },
            {
                id: "main-math-det-p08",
                topic: "Determinant Identities",
                difficulty: "Hard",
                question: "If A is an invertible 3 × 3 matrix and det(A) = -2, find det(adj(A)).",
                options: ["-8", "-4", "4", "8"],
                answer: 2,
                explanation: "For an n × n matrix, det(adj(A)) = [det(A)]^(n-1). Therefore (-2)² = 4."
            },
            {
                id: "main-math-det-p09",
                topic: "Parameter-Based Determinants",
                difficulty: "Hard",
                question: "For which values of k is the determinant [[k, 2], [8, k]] equal to zero?",
                options: [
                    "k = 4 only",
                    "k = -4 only",
                    "k = ±4",
                    "k = ±2"
                ],
                answer: 2,
                explanation: "The determinant is k² - 16. Setting it equal to zero gives (k - 4)(k + 4) = 0, so k = ±4."
            }
        ],

        test: [
            {
                id: "main-math-det-t01",
                topic: "Second-Order Determinants",
                difficulty: "Foundation",
                question: "Evaluate the determinant [[5, 2], [3, 4]].",
                options: ["10", "14", "17", "26"],
                answer: 1,
                explanation: "The determinant is 5(4) - 2(3) = 20 - 6 = 14."
            },
            {
                id: "main-math-det-t02",
                topic: "Determinant Properties",
                difficulty: "Foundation",
                question: "If two rows of a determinant are interchanged, what happens to its value?",
                options: [
                    "It remains unchanged",
                    "It becomes zero",
                    "Its sign changes",
                    "It is squared"
                ],
                answer: 2,
                explanation: "Interchanging any two rows or columns changes the sign of the determinant."
            },
            {
                id: "main-math-det-t03",
                topic: "Third-Order Determinants",
                difficulty: "Medium",
                question: "Evaluate the determinant [[2, 1, 0], [3, 2, 1], [1, 0, 2]].",
                options: ["1", "3", "5", "7"],
                answer: 1,
                explanation: "Expanding along the first row gives 2(4) - 1(6 - 1) = 8 - 5 = 3."
            },
            {
                id: "main-math-det-t04",
                topic: "Inverse Matrices",
                difficulty: "Medium",
                question: "If A is a 2 × 2 invertible matrix with det(A) = 5, find det(A⁻¹).",
                options: ["5", "-5", "1/5", "-1/5"],
                answer: 2,
                explanation: "For an invertible matrix, det(A⁻¹) = 1/det(A) = 1/5."
            },
            {
                id: "main-math-det-t05",
                topic: "Cramer's Rule",
                difficulty: "Hard",
                question: "Using Cramer's rule, solve for x in the system 2x + y = 7 and x - y = 2.",
                options: ["1", "2", "3", "4"],
                answer: 2,
                explanation: "The coefficient determinant is -3. Replacing the x-column gives determinant -9. Hence x = (-9)/(-3) = 3."
            },
            {
                id: "main-math-det-t06",
                topic: "Determinant Properties",
                difficulty: "Hard",
                question: "If A and B are 3 × 3 matrices with det(A) = 2 and det(B) = -3, find det(2AB).",
                options: ["-12", "-24", "-48", "48"],
                answer: 2,
                explanation: "det(2AB) = 2³ det(A)det(B) = 8 × 2 × (-3) = -48."
            }
        ]

    },

    "Sets, Relations and Functions": {
        practice: [
            {
                id: "main-math-srf-p01",
                topic: "Set Operations",
                difficulty: "Foundation",
                question: "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∩ B.",
                options: [
                    "{1, 2}",
                    "{3, 4}",
                    "{1, 2, 3, 4, 5, 6}",
                    "{5, 6}"
                ],
                answer: 1,
                explanation: "The intersection contains elements common to both sets. Therefore A ∩ B = {3, 4}."
            },
            {
                id: "main-math-srf-p02",
                topic: "Union of Sets",
                difficulty: "Foundation",
                question: "If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, find n(A ∪ B).",
                options: ["25", "30", "35", "40"],
                answer: 1,
                explanation: "Using n(A ∪ B) = n(A) + n(B) - n(A ∩ B), we get 20 + 15 - 5 = 30."
            },
            {
                id: "main-math-srf-p03",
                topic: "Power Sets",
                difficulty: "Foundation",
                question: "How many subsets does a set containing 5 distinct elements have?",
                options: ["10", "16", "25", "32"],
                answer: 3,
                explanation: "A set with n elements has 2ⁿ subsets. Therefore the number of subsets is 2⁵ = 32."
            },
            {
                id: "main-math-srf-p04",
                topic: "Cartesian Product",
                difficulty: "Medium",
                question: "If A has 3 elements and B has 4 elements, how many ordered pairs belong to A × B?",
                options: ["7", "12", "16", "24"],
                answer: 1,
                explanation: "The Cartesian product contains n(A) × n(B) ordered pairs. Thus 3 × 4 = 12."
            },
            {
                id: "main-math-srf-p05",
                topic: "Domain of Functions",
                difficulty: "Medium",
                question: "Find the domain of the real-valued function f(x) = 1/(x - 3).",
                options: [
                    "All real numbers",
                    "All real numbers except 0",
                    "All real numbers except 3",
                    "Only positive real numbers"
                ],
                answer: 2,
                explanation: "The denominator cannot equal zero. Hence x - 3 ≠ 0, so x ≠ 3."
            },
            {
                id: "main-math-srf-p06",
                topic: "Range of Functions",
                difficulty: "Medium",
                question: "Find the range of f(x) = x² + 2 for x belonging to all real numbers.",
                options: [
                    "(-∞, ∞)",
                    "[0, ∞)",
                    "[2, ∞)",
                    "(-∞, 2]"
                ],
                answer: 2,
                explanation: "Since x² ≥ 0, x² + 2 ≥ 2. The minimum value is 2 at x = 0, and there is no upper bound."
            },
            {
                id: "main-math-srf-p07",
                topic: "Types of Relations",
                difficulty: "Medium",
                question: "On the set of integers, the relation aRb defined by a - b being divisible by 3 is:",
                options: [
                    "Reflexive only",
                    "Symmetric only",
                    "Reflexive and symmetric but not transitive",
                    "An equivalence relation"
                ],
                answer: 3,
                explanation: "The relation is reflexive because a - a = 0, symmetric because divisibility is preserved under negation, and transitive because divisible differences add. Therefore it is an equivalence relation."
            },
            {
                id: "main-math-srf-p08",
                topic: "Composition of Functions",
                difficulty: "Hard",
                question: "If f(x) = 2x + 1 and g(x) = x², find (g ∘ f)(3).",
                options: ["25", "36", "49", "64"],
                answer: 2,
                explanation: "First f(3) = 2(3) + 1 = 7. Then g(f(3)) = g(7) = 49."
            },
            {
                id: "main-math-srf-p09",
                topic: "One-One Functions",
                difficulty: "Hard",
                question: "Which of the following functions from R to R is one-one?",
                options: [
                    "f(x) = x²",
                    "f(x) = |x|",
                    "f(x) = x³",
                    "f(x) = cos(x)"
                ],
                answer: 2,
                explanation: "The function x³ is strictly increasing over all real numbers, so distinct inputs always produce distinct outputs."
            }
        ],

        test: [
            {
                id: "main-math-srf-t01",
                topic: "Set Difference",
                difficulty: "Foundation",
                question: "If A = {1, 2, 3, 4, 5} and B = {2, 4, 6}, find A - B.",
                options: [
                    "{1, 3, 5}",
                    "{2, 4}",
                    "{1, 3, 5, 6}",
                    "{6}"
                ],
                answer: 0,
                explanation: "A - B contains elements of A that are not in B. Therefore A - B = {1, 3, 5}."
            },
            {
                id: "main-math-srf-t02",
                topic: "Number of Relations",
                difficulty: "Foundation",
                question: "If A has 2 elements and B has 3 elements, how many relations are possible from A to B?",
                options: ["6", "12", "32", "64"],
                answer: 3,
                explanation: "A × B has 2 × 3 = 6 ordered pairs. Every subset of A × B defines a relation, so there are 2⁶ = 64 relations."
            },
            {
                id: "main-math-srf-t03",
                topic: "Domain",
                difficulty: "Medium",
                question: "Find the domain of the real-valued function f(x) = √(x - 5).",
                options: [
                    "x > 5",
                    "x ≥ 5",
                    "x ≤ 5",
                    "All real numbers"
                ],
                answer: 1,
                explanation: "The expression inside a real square root must be nonnegative. Therefore x - 5 ≥ 0, giving x ≥ 5."
            },
            {
                id: "main-math-srf-t04",
                topic: "Function Composition",
                difficulty: "Medium",
                question: "If f(x) = x + 2 and g(x) = 3x, find (f ∘ g)(4).",
                options: ["12", "14", "18", "20"],
                answer: 1,
                explanation: "First g(4) = 12. Then f(12) = 12 + 2 = 14."
            },
            {
                id: "main-math-srf-t05",
                topic: "Inverse Functions",
                difficulty: "Hard",
                question: "If f(x) = (2x - 3)/5, find f⁻¹(7).",
                options: ["16", "17", "18", "19"],
                answer: 3,
                explanation: "Let y = (2x - 3)/5. Then x = (5y + 3)/2. Thus f⁻¹(7) = (35 + 3)/2 = 19."
            },
            {
                id: "main-math-srf-t06",
                topic: "Onto Functions",
                difficulty: "Hard",
                question: "Which function from R to R is onto?",
                options: [
                    "f(x) = x²",
                    "f(x) = eˣ",
                    "f(x) = x³ + 1",
                    "f(x) = |x|"
                ],
                answer: 2,
                explanation: "The function x³ + 1 takes every real value because x³ ranges over all real numbers. Therefore it is onto R."
            }
        ]

    },

    "Trigonometric Functions": {
        practice: [
            {
                id: "main-math-trig-p01",
                topic: "Standard Trigonometric Values",
                difficulty: "Foundation",
                question: "Find the value of sin(30°) + cos(60°).",
                options: ["0", "1/2", "1", "√3"],
                answer: 2,
                explanation: "sin(30°) = 1/2 and cos(60°) = 1/2. Their sum is 1."
            },
            {
                id: "main-math-trig-p02",
                topic: "Trigonometric Identities",
                difficulty: "Foundation",
                question: "Simplify (1 - cos²θ)/sin²θ, where sinθ ≠ 0.",
                options: ["0", "1", "sin²θ", "cos²θ"],
                answer: 1,
                explanation: "Using sin²θ + cos²θ = 1, the numerator becomes sin²θ. The ratio is 1."
            },
            {
                id: "main-math-trig-p03",
                topic: "Periodicity",
                difficulty: "Foundation",
                question: "What is the fundamental period of tan(x)?",
                options: ["π/2", "π", "2π", "4π"],
                answer: 1,
                explanation: "tan(x + π) = tan(x), and π is its smallest positive period."
            },
            {
                id: "main-math-trig-p04",
                topic: "Double-Angle Identities",
                difficulty: "Medium",
                question: "If sinθ = 3/5 and θ is acute, find sin(2θ).",
                options: ["6/25", "12/25", "24/25", "1"],
                answer: 2,
                explanation: "Since θ is acute, cosθ = 4/5. Thus sin(2θ) = 2sinθcosθ = 2(3/5)(4/5) = 24/25."
            },
            {
                id: "main-math-trig-p05",
                topic: "Trigonometric Equations",
                difficulty: "Medium",
                question: "How many solutions does sin(x) = 1/2 have in the interval [0, 2π)?",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The solutions are x = π/6 and x = 5π/6. Therefore there are 2 solutions."
            },
            {
                id: "main-math-trig-p06",
                topic: "Compound Angles",
                difficulty: "Medium",
                question: "Find the exact value of cos(75°).",
                options: [
                    "(√6 + √2)/4",
                    "(√6 - √2)/4",
                    "(√3 - 1)/2",
                    "(√3 + 1)/2"
                ],
                answer: 1,
                explanation: "cos(75°) = cos(45° + 30°) = cos45°cos30° - sin45°sin30° = (√6 - √2)/4."
            },
            {
                id: "main-math-trig-p07",
                topic: "Trigonometric Identities",
                difficulty: "Medium",
                question: "Simplify (1 + tan²θ)/(1 + cot²θ), where both expressions are defined.",
                options: ["tan²θ", "cot²θ", "1", "sin²θ"],
                answer: 0,
                explanation: "Use 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ. Their ratio is sin²θ/cos²θ = tan²θ."
            },
            {
                id: "main-math-trig-p08",
                topic: "Trigonometric Equations",
                difficulty: "Hard",
                question: "Find the sum of all solutions of 2cos²x - 3cosx + 1 = 0 in [0, 2π).",
                options: ["π", "3π/2", "2π", "5π/2"],
                answer: 2,
                explanation: "Factor to get (2cosx - 1)(cosx - 1) = 0. The solutions are 0, π/3 and 5π/3. Their sum is 2π."
            },
            {
                id: "main-math-trig-p09",
                topic: "Multiple-Angle Identities",
                difficulty: "Hard",
                question: "If sinθ + cosθ = √(3/2), find sin(2θ).",
                options: ["-1/2", "0", "1/2", "1"],
                answer: 2,
                explanation: "Squaring gives (sinθ + cosθ)² = 1 + sin(2θ) = 3/2. Hence sin(2θ) = 1/2."
            }
        ],

        test: [
            {
                id: "main-math-trig-t01",
                topic: "Standard Values",
                difficulty: "Foundation",
                question: "Find the value of tan(45°) + sin(90°).",
                options: ["0", "1", "2", "√2"],
                answer: 2,
                explanation: "tan(45°) = 1 and sin(90°) = 1, so the sum is 2."
            },
            {
                id: "main-math-trig-t02",
                topic: "Trigonometric Identities",
                difficulty: "Foundation",
                question: "Simplify sec²θ - tan²θ.",
                options: ["0", "1", "sin²θ", "cos²θ"],
                answer: 1,
                explanation: "The Pythagorean identity sec²θ = 1 + tan²θ gives sec²θ - tan²θ = 1."
            },
            {
                id: "main-math-trig-t03",
                topic: "Double-Angle Formula",
                difficulty: "Medium",
                question: "If cosθ = 5/13 and θ is acute, find cos(2θ).",
                options: ["-119/169", "-25/169", "119/169", "144/169"],
                answer: 0,
                explanation: "cos(2θ) = 2cos²θ - 1 = 2(25/169) - 1 = -119/169."
            },
            {
                id: "main-math-trig-t04",
                topic: "Trigonometric Equations",
                difficulty: "Medium",
                question: "How many solutions does cos(2x) = 0 have in [0, 2π)?",
                options: ["2", "3", "4", "6"],
                answer: 2,
                explanation: "2x = π/2 + kπ, so x = π/4 + kπ/2. The interval contains four solutions."
            },
            {
                id: "main-math-trig-t05",
                topic: "Compound Angles",
                difficulty: "Hard",
                question: "Find the exact value of tan(75°).",
                options: [
                    "2 - √3",
                    "√3 - 1",
                    "2 + √3",
                    "√3 + 1"
                ],
                answer: 2,
                explanation: "tan(75°) = tan(45° + 30°) = (1 + 1/√3)/(1 - 1/√3) = 2 + √3."
            },
            {
                id: "main-math-trig-t06",
                topic: "Trigonometric Equations",
                difficulty: "Hard",
                question: "Find the sum of all solutions of sin(2x) = sin(x) in [0, 2π).",
                options: ["2π", "3π", "4π", "5π"],
                answer: 1,
                explanation: "sin(2x) = sinx gives sinx(2cosx - 1) = 0. The solutions in [0, 2π) are 0, π, π/3 and 5π/3. Their sum is 3π."
            }
        ]

    },

    "Inverse Trigonometric Functions": {
        practice: [
            {
                id: "main-math-itf-p01",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find the principal value of sin⁻¹(1/2).",
                options: ["π/6", "π/3", "2π/3", "5π/6"],
                answer: 0,
                explanation: "The principal range of sin⁻¹ is [-π/2, π/2]. Since sin(π/6) = 1/2, the value is π/6."
            },
            {
                id: "main-math-itf-p02",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find cos⁻¹(-1/2).",
                options: ["π/3", "2π/3", "4π/3", "-π/3"],
                answer: 1,
                explanation: "The principal range of cos⁻¹ is [0, π]. Since cos(2π/3) = -1/2, the value is 2π/3."
            },
            {
                id: "main-math-itf-p03",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find tan⁻¹(1).",
                options: ["π/6", "π/4", "π/3", "π/2"],
                answer: 1,
                explanation: "The principal range of tan⁻¹ is (-π/2, π/2). Since tan(π/4) = 1, the value is π/4."
            },
            {
                id: "main-math-itf-p04",
                topic: "Domains",
                difficulty: "Medium",
                question: "Find the domain of f(x) = sin⁻¹(2x - 1).",
                options: [
                    "[-1, 1]",
                    "[0, 1]",
                    "[0, 2]",
                    "All real numbers"
                ],
                answer: 1,
                explanation: "For sin⁻¹(2x - 1) to be real, -1 ≤ 2x - 1 ≤ 1. Solving gives 0 ≤ x ≤ 1."
            },
            {
                id: "main-math-itf-p05",
                topic: "Inverse Trigonometric Identities",
                difficulty: "Medium",
                question: "Find sin⁻¹(3/5) + cos⁻¹(3/5).",
                options: ["0", "π/4", "π/2", "π"],
                answer: 2,
                explanation: "For x in [-1, 1], sin⁻¹(x) + cos⁻¹(x) = π/2."
            },
            {
                id: "main-math-itf-p06",
                topic: "Composition",
                difficulty: "Medium",
                question: "Find sin(tan⁻¹(3/4)).",
                options: ["3/5", "4/5", "3/4", "5/4"],
                answer: 0,
                explanation: "Let θ = tan⁻¹(3/4). Then tanθ = 3/4. Using a right triangle with sides 3, 4, and 5 gives sinθ = 3/5."
            },
            {
                id: "main-math-itf-p07",
                topic: "Principal Value Branches",
                difficulty: "Medium",
                question: "Find sin⁻¹(sin(5π/6)).",
                options: ["5π/6", "π/6", "-π/6", "2π/3"],
                answer: 1,
                explanation: "sin(5π/6) = 1/2. The principal value sin⁻¹(1/2) is π/6."
            },
            {
                id: "main-math-itf-p08",
                topic: "Inverse Tangent Identities",
                difficulty: "Hard",
                question: "Find tan⁻¹(1/2) + tan⁻¹(1/3).",
                options: ["π/6", "π/4", "π/3", "π/2"],
                answer: 1,
                explanation: "Using tan(A + B) = (tanA + tanB)/(1 - tanA tanB), we get (1/2 + 1/3)/(1 - 1/6) = 1. Both angles are positive and their sum is less than π/2, so the sum is π/4."
            },
            {
                id: "main-math-itf-p09",
                topic: "Inverse Trigonometric Equations",
                difficulty: "Hard",
                question: "If 2sin⁻¹(x) = π/3, find x.",
                options: ["1/2", "√2/2", "√3/2", "1"],
                answer: 0,
                explanation: "Divide by 2 to get sin⁻¹(x) = π/6. Therefore x = sin(π/6) = 1/2."
            }
        ],

        test: [
            {
                id: "main-math-itf-t01",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find cos⁻¹(0).",
                options: ["0", "π/4", "π/2", "π"],
                answer: 2,
                explanation: "cos(π/2) = 0, and π/2 lies in the principal range [0, π]."
            },
            {
                id: "main-math-itf-t02",
                topic: "Ranges",
                difficulty: "Foundation",
                question: "What is the principal range of tan⁻¹(x)?",
                options: [
                    "[-π/2, π/2]",
                    "(-π/2, π/2)",
                    "[0, π]",
                    "[-π, π]"
                ],
                answer: 1,
                explanation: "The principal range of tan⁻¹ is the open interval (-π/2, π/2)."
            },
            {
                id: "main-math-itf-t03",
                topic: "Composition",
                difficulty: "Medium",
                question: "Find cos(sin⁻¹(5/13)).",
                options: ["5/13", "12/13", "-12/13", "13/12"],
                answer: 1,
                explanation: "Let θ = sin⁻¹(5/13). Since θ lies in [-π/2, π/2], cosθ is nonnegative. Thus cosθ = √(1 - 25/169) = 12/13."
            },
            {
                id: "main-math-itf-t04",
                topic: "Principal Value Branches",
                difficulty: "Medium",
                question: "Find cos⁻¹(cos(5π/3)).",
                options: ["5π/3", "π/3", "2π/3", "-π/3"],
                answer: 1,
                explanation: "cos(5π/3) = 1/2. The principal value cos⁻¹(1/2) is π/3."
            },
            {
                id: "main-math-itf-t05",
                topic: "Inverse Tangent Identities",
                difficulty: "Hard",
                question: "Find tan⁻¹(2) + tan⁻¹(3).",
                options: [
                    "π/4",
                    "π/2",
                    "3π/4",
                    "π"
                ],
                answer: 2,
                explanation: "The tangent of the sum is (2 + 3)/(1 - 6) = -1. Since both inverse tangents are positive and their sum lies between π/2 and π, the sum is 3π/4."
            },
            {
                id: "main-math-itf-t06",
                topic: "Inverse Trigonometric Equations",
                difficulty: "Hard",
                question: "If sin⁻¹(x) + sin⁻¹(1/2) = π/2, find x.",
                options: ["1/2", "√2/2", "√3/2", "1"],
                answer: 2,
                explanation: "Since sin⁻¹(1/2) = π/6, we have sin⁻¹(x) = π/2 - π/6 = π/3. Therefore x = √3/2."
            }
        ]

    },

    "Limits and Continuity": {
        practice: [
            {
                id: "main-math-lc-p01",
                topic: "Algebraic Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→2) (x² - 4)/(x - 2).",
                options: ["2", "4", "6", "8"],
                answer: 1,
                explanation: "Factor x² - 4 = (x - 2)(x + 2). Cancel x - 2 and substitute x = 2 to obtain 4."
            },
            {
                id: "main-math-lc-p02",
                topic: "Standard Trigonometric Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→0) sin(5x)/x, where angles are measured in radians.",
                options: ["0", "1", "5", "1/5"],
                answer: 2,
                explanation: "Write sin(5x)/x = 5[sin(5x)/(5x)]. Since lim(t→0) sin(t)/t = 1, the limit is 5."
            },
            {
                id: "main-math-lc-p03",
                topic: "Continuity",
                difficulty: "Foundation",
                question: "Which of the following functions is continuous for every real x?",
                options: [
                    "f(x) = 1/x",
                    "f(x) = x² + 3x + 1",
                    "f(x) = 1/(x - 2)",
                    "f(x) = √(-x), for real x"
                ],
                answer: 1,
                explanation: "Every polynomial is continuous over all real numbers. The other functions have restricted domains."
            },
            {
                id: "main-math-lc-p04",
                topic: "Rationalization",
                difficulty: "Medium",
                question: "Evaluate lim(x→0) (√(1 + x) - 1)/x.",
                options: ["0", "1/2", "1", "2"],
                answer: 1,
                explanation: "Multiply numerator and denominator by √(1 + x) + 1. The expression becomes 1/(√(1 + x) + 1), which approaches 1/2."
            },
            {
                id: "main-math-lc-p05",
                topic: "Standard Limits",
                difficulty: "Medium",
                question: "Evaluate lim(x→0) (1 - cos(4x))/x², with x measured in radians.",
                options: ["2", "4", "8", "16"],
                answer: 2,
                explanation: "Using lim(t→0) (1 - cos t)/t² = 1/2, the limit equals 4²/2 = 8."
            },
            {
                id: "main-math-lc-p06",
                topic: "Continuity of Piecewise Functions",
                difficulty: "Medium",
                question: "Let f(x) = (x² - 1)/(x - 1) for x ≠ 1, and f(1) = k. Find k so that f is continuous at x = 1.",
                options: ["0", "1", "2", "3"],
                answer: 2,
                explanation: "For x ≠ 1, f(x) = x + 1. Therefore lim(x→1) f(x) = 2. Continuity requires f(1) = k = 2."
            },
            {
                id: "main-math-lc-p07",
                topic: "One-Sided Limits",
                difficulty: "Medium",
                question: "For f(x) = |x|/x, where x ≠ 0, which statement about lim(x→0) f(x) is correct?",
                options: [
                    "The limit is 0",
                    "The limit is 1",
                    "The limit is -1",
                    "The two-sided limit does not exist"
                ],
                answer: 3,
                explanation: "As x approaches 0 from the right, f(x) = 1. From the left, f(x) = -1. Since the one-sided limits differ, the two-sided limit does not exist."
            },
            {
                id: "main-math-lc-p08",
                topic: "Limits at Infinity",
                difficulty: "Hard",
                question: "Evaluate lim(x→∞) (3x² - 2x + 1)/(5x² + 4).",
                options: ["0", "3/5", "5/3", "1"],
                answer: 1,
                explanation: "Divide numerator and denominator by x². Terms containing 1/x or 1/x² approach zero, leaving 3/5."
            },
            {
                id: "main-math-lc-p09",
                topic: "Parameter-Based Continuity",
                difficulty: "Hard",
                question: "Let f(x) = ax + 2 for x < 1, and f(x) = x² + 3 for x ≥ 1. Find a so that f is continuous at x = 1.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The left-hand limit is a + 2. The right-hand limit and f(1) are 4. Thus a + 2 = 4, giving a = 2."
            }
        ],

        test: [
            {
                id: "main-math-lc-t01",
                topic: "Algebraic Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→3) (x² - 9)/(x - 3).",
                options: ["3", "6", "9", "12"],
                answer: 1,
                explanation: "Factor x² - 9 = (x - 3)(x + 3). Cancel the common factor and substitute x = 3 to obtain 6."
            },
            {
                id: "main-math-lc-t02",
                topic: "Standard Trigonometric Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→0) tan(3x)/x, where angles are measured in radians.",
                options: ["0", "1", "3", "1/3"],
                answer: 2,
                explanation: "tan(3x)/x = 3[tan(3x)/(3x)]. Using lim(t→0) tan(t)/t = 1, the answer is 3."
            },
            {
                id: "main-math-lc-t03",
                topic: "Rationalization",
                difficulty: "Medium",
                question: "Evaluate lim(x→4) (√x - 2)/(x - 4).",
                options: ["1/2", "1/4", "1/8", "4"],
                answer: 1,
                explanation: "Rationalize to get 1/(√x + 2). Substituting x = 4 gives 1/4."
            },
            {
                id: "main-math-lc-t04",
                topic: "Continuity",
                difficulty: "Medium",
                question: "Let f(x) = 2x + 1 for x < 2, and f(x) = kx - 1 for x ≥ 2. Find k so that f is continuous at x = 2.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "The left-hand limit is 2(2) + 1 = 5. The right-hand value is 2k - 1. Setting 2k - 1 = 5 gives k = 3."
            },
            {
                id: "main-math-lc-t05",
                topic: "Exponential Limits",
                difficulty: "Hard",
                question: "Evaluate lim(x→0) (e^(2x) - 1)/x.",
                options: ["0", "1", "2", "e²"],
                answer: 2,
                explanation: "Using lim(t→0) (e^t - 1)/t = 1, rewrite the expression as 2[(e^(2x) - 1)/(2x)]. The limit is 2."
            },
            {
                id: "main-math-lc-t06",
                topic: "Parameter-Based Limits",
                difficulty: "Hard",
                question: "Find a such that lim(x→2) (x² + ax - 6)/(x - 2) exists as a finite real number.",
                options: ["-1", "0", "1", "2"],
                answer: 2,
                explanation: "For a finite limit, the numerator must also vanish at x = 2. Thus 4 + 2a - 6 = 0, giving a = 1. The numerator then factors as (x - 2)(x + 3)."
            }
        ]

    },

    "Differentiability and Derivatives": {
        practice: [
            {
                id: "main-math-dd-p01",
                topic: "Standard Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx (x⁵).",
                options: ["x⁴", "4x⁵", "5x⁴", "5x⁵"],
                answer: 2,
                explanation: "Using the power rule d/dx(xⁿ) = nx^(n-1), the derivative of x⁵ is 5x⁴."
            },
            {
                id: "main-math-dd-p02",
                topic: "Trigonometric Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx (sin x + cos x).",
                options: [
                    "cos x + sin x",
                    "cos x - sin x",
                    "sin x - cos x",
                    "-sin x - cos x"
                ],
                answer: 1,
                explanation: "The derivative of sin x is cos x and the derivative of cos x is -sin x. Therefore the result is cos x - sin x."
            },
            {
                id: "main-math-dd-p03",
                topic: "Derivative at a Point",
                difficulty: "Foundation",
                question: "If f(x) = x² + 3x, find f'(2).",
                options: ["5", "6", "7", "8"],
                answer: 2,
                explanation: "Differentiate to get f'(x) = 2x + 3. Substituting x = 2 gives 7."
            },
            {
                id: "main-math-dd-p04",
                topic: "Product Rule",
                difficulty: "Medium",
                question: "Find d/dx (x² sin x).",
                options: [
                    "2x cos x",
                    "x² cos x",
                    "2x sin x + x² cos x",
                    "2x sin x - x² cos x"
                ],
                answer: 2,
                explanation: "Apply the product rule: d(uv)/dx = u'v + uv'. Therefore the derivative is 2x sin x + x² cos x."
            },
            {
                id: "main-math-dd-p05",
                topic: "Chain Rule",
                difficulty: "Medium",
                question: "Find d/dx [(3x + 1)⁴].",
                options: [
                    "4(3x + 1)³",
                    "12(3x + 1)³",
                    "3(3x + 1)⁴",
                    "12(3x + 1)⁴"
                ],
                answer: 1,
                explanation: "By the chain rule, the derivative is 4(3x + 1)³ × 3 = 12(3x + 1)³."
            },
            {
                id: "main-math-dd-p06",
                topic: "Quotient Rule",
                difficulty: "Medium",
                question: "Find d/dx [x/(x + 1)], where x ≠ -1.",
                options: [
                    "1/(x + 1)",
                    "1/(x + 1)²",
                    "-1/(x + 1)²",
                    "x/(x + 1)²"
                ],
                answer: 1,
                explanation: "Using the quotient rule gives [(x + 1) - x]/(x + 1)² = 1/(x + 1)²."
            },
            {
                id: "main-math-dd-p07",
                topic: "Implicit Differentiation",
                difficulty: "Medium",
                question: "If x² + y² = 25, find dy/dx at the point (3, 4).",
                options: ["3/4", "-3/4", "4/3", "-4/3"],
                answer: 1,
                explanation: "Differentiating implicitly gives 2x + 2y(dy/dx) = 0, so dy/dx = -x/y = -3/4."
            },
            {
                id: "main-math-dd-p08",
                topic: "Logarithmic Differentiation",
                difficulty: "Hard",
                question: "For x > 0, find d/dx (xˣ).",
                options: [
                    "xˣ",
                    "xˣ ln x",
                    "xˣ(ln x + 1)",
                    "xˣ/x"
                ],
                answer: 2,
                explanation: "Let y = xˣ. Taking logarithms gives ln y = x ln x. Differentiating yields y'/y = ln x + 1, so y' = xˣ(ln x + 1)."
            },
            {
                id: "main-math-dd-p09",
                topic: "Differentiability",
                difficulty: "Hard",
                question: "For what value of a is f(x) = |x - a| not differentiable at x = 2?",
                options: ["0", "1", "2", "3"],
                answer: 2,
                explanation: "The absolute value function |x - a| has a sharp corner at x = a. It is not differentiable at x = 2 when a = 2."
            }
        ],

        test: [
            {
                id: "main-math-dd-t01",
                topic: "Exponential Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx (e^(3x)).",
                options: [
                    "e^(3x)",
                    "3e^(3x)",
                    "3xe^(3x)",
                    "e^x"
                ],
                answer: 1,
                explanation: "Using the chain rule, d/dx(e^(3x)) = e^(3x) × 3 = 3e^(3x)."
            },
            {
                id: "main-math-dd-t02",
                topic: "Logarithmic Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx [ln(x² + 1)].",
                options: [
                    "1/(x² + 1)",
                    "2x/(x² + 1)",
                    "2/(x² + 1)",
                    "ln(2x)"
                ],
                answer: 1,
                explanation: "Using d/dx[ln u] = u'/u, the derivative is 2x/(x² + 1)."
            },
            {
                id: "main-math-dd-t03",
                topic: "Chain Rule",
                difficulty: "Medium",
                question: "Find d/dx [sin(2x²)].",
                options: [
                    "2x cos(2x²)",
                    "4x cos(2x²)",
                    "4x sin(2x²)",
                    "cos(2x²)"
                ],
                answer: 1,
                explanation: "Apply the chain rule: cos(2x²) × d/dx(2x²) = 4x cos(2x²)."
            },
            {
                id: "main-math-dd-t04",
                topic: "Implicit Differentiation",
                difficulty: "Medium",
                question: "If xy = 12, find dy/dx at the point (3, 4).",
                options: ["-4/3", "-3/4", "3/4", "4/3"],
                answer: 0,
                explanation: "Differentiate xy = 12 to get y + x(dy/dx) = 0. Hence dy/dx = -y/x = -4/3."
            },
            {
                id: "main-math-dd-t05",
                topic: "Differentiability at a Point",
                difficulty: "Hard",
                question: "Let f(x) = x² for x ≤ 1 and f(x) = ax + 1 for x > 1. Find a so that f is differentiable at x = 1.",
                options: [
                    "a = 0",
                    "a = 1",
                    "a = 2",
                    "No such value exists"
                ],
                answer: 3,
                explanation: "Continuity requires 1 = a + 1, giving a = 0. Equality of one-sided derivatives requires 2 = a, giving a = 2. These conditions conflict, so no value of a makes the function differentiable at x = 1."
            },
            {
                id: "main-math-dd-t06",
                topic: "Second Derivatives",
                difficulty: "Hard",
                question: "If y = x³eˣ, find d²y/dx².",
                options: [
                    "eˣ(x³ + 3x²)",
                    "eˣ(x³ + 6x² + 6x)",
                    "eˣ(3x² + 6x)",
                    "eˣ(x³ + 9x² + 6x)"
                ],
                answer: 1,
                explanation: "First, y' = eˣ(x³ + 3x²). Differentiating again gives y'' = eˣ(x³ + 3x²) + eˣ(3x² + 6x) = eˣ(x³ + 6x² + 6x)."
            }
        ]

    },

    "Applications of Derivatives": {
        practice: [
            {
                id: "main-math-aod-p01",
                topic: "Increasing Functions",
                difficulty: "Foundation",
                question: "For f(x) = x², on which interval is the function strictly increasing?",
                options: [
                    "(-∞, 0)",
                    "(0, ∞)",
                    "(-∞, ∞)",
                    "(-1, 1)"
                ],
                answer: 1,
                explanation: "f'(x) = 2x. For x > 0, f'(x) > 0, so the function is strictly increasing on (0, ∞)."
            },
            {
                id: "main-math-aod-p02",
                topic: "Slope of Tangent",
                difficulty: "Foundation",
                question: "Find the slope of the tangent to y = x³ at x = 2.",
                options: ["4", "6", "8", "12"],
                answer: 3,
                explanation: "dy/dx = 3x². At x = 2, the slope is 3(2²) = 12."
            },
            {
                id: "main-math-aod-p03",
                topic: "Stationary Points",
                difficulty: "Foundation",
                question: "Find the x-coordinate of the stationary point of f(x) = x² - 6x + 5.",
                options: ["2", "3", "5", "6"],
                answer: 1,
                explanation: "At a stationary point, f'(x) = 0. Since f'(x) = 2x - 6, we get x = 3."
            },
            {
                id: "main-math-aod-p04",
                topic: "Equation of Tangent",
                difficulty: "Medium",
                question: "Find the equation of the tangent to y = x² at the point (1, 1).",
                options: [
                    "y = x + 1",
                    "y = 2x - 1",
                    "y = 2x + 1",
                    "y = x - 1"
                ],
                answer: 1,
                explanation: "The derivative is dy/dx = 2x, so the slope at x = 1 is 2. Using y - 1 = 2(x - 1), we obtain y = 2x - 1."
            },
            {
                id: "main-math-aod-p05",
                topic: "Local Maxima and Minima",
                difficulty: "Medium",
                question: "Find the minimum value of f(x) = x² - 4x + 7 for real x.",
                options: ["2", "3", "4", "7"],
                answer: 1,
                explanation: "Complete the square: f(x) = (x - 2)² + 3. Since the squared term is nonnegative, the minimum value is 3."
            },
            {
                id: "main-math-aod-p06",
                topic: "Equation of Normal",
                difficulty: "Medium",
                question: "Find the slope of the normal to y = x² at x = 1.",
                options: ["2", "1/2", "-2", "-1/2"],
                answer: 3,
                explanation: "The tangent slope is dy/dx = 2x = 2 at x = 1. The normal slope is its negative reciprocal, -1/2."
            },
            {
                id: "main-math-aod-p07",
                topic: "Increasing and Decreasing Intervals",
                difficulty: "Medium",
                question: "For f(x) = x³ - 3x, on which interval is the function strictly decreasing?",
                options: [
                    "(-∞, -1)",
                    "(-1, 1)",
                    "(1, ∞)",
                    "(-∞, ∞)"
                ],
                answer: 1,
                explanation: "f'(x) = 3x² - 3 = 3(x² - 1). This derivative is negative when -1 < x < 1, so the function decreases there."
            },
            {
                id: "main-math-aod-p08",
                topic: "Maxima and Minima",
                difficulty: "Hard",
                question: "Find the local maximum value of f(x) = x³ - 3x² + 2.",
                options: ["-2", "0", "2", "4"],
                answer: 2,
                explanation: "f'(x) = 3x(x - 2), so the stationary points are x = 0 and x = 2. Since f''(0) = -6 < 0, x = 0 is a local maximum. Its value is f(0) = 2."
            },
            {
                id: "main-math-aod-p09",
                topic: "Rates of Change",
                difficulty: "Hard",
                question: "The radius of a circle increases at 2 cm/s. Find the rate of increase of its area when the radius is 5 cm.",
                options: [
                    "10π cm²/s",
                    "20π cm²/s",
                    "25π cm²/s",
                    "40π cm²/s"
                ],
                answer: 1,
                explanation: "Area A = πr². Differentiating with respect to time gives dA/dt = 2πr(dr/dt). At r = 5 and dr/dt = 2, the rate is 20π cm²/s."
            }
        ],

        test: [
            {
                id: "main-math-aod-t01",
                topic: "Slope of Tangent",
                difficulty: "Foundation",
                question: "Find the slope of the tangent to y = 3x² + 2x at x = 1.",
                options: ["5", "6", "8", "10"],
                answer: 2,
                explanation: "dy/dx = 6x + 2. At x = 1, the slope is 6 + 2 = 8."
            },
            {
                id: "main-math-aod-t02",
                topic: "Minimum Value",
                difficulty: "Foundation",
                question: "Find the minimum value of f(x) = x² + 4x + 9 for real x.",
                options: ["4", "5", "7", "9"],
                answer: 1,
                explanation: "f(x) = (x + 2)² + 5. The minimum occurs at x = -2 and equals 5."
            },
            {
                id: "main-math-aod-t03",
                topic: "Equation of Tangent",
                difficulty: "Medium",
                question: "Find the equation of the tangent to y = x³ at the point (1, 1).",
                options: [
                    "y = 3x - 2",
                    "y = 3x + 2",
                    "y = x",
                    "y = x + 2"
                ],
                answer: 0,
                explanation: "The tangent slope is 3x² = 3 at x = 1. Using y - 1 = 3(x - 1), we obtain y = 3x - 2."
            },
            {
                id: "main-math-aod-t04",
                topic: "Local Extrema",
                difficulty: "Medium",
                question: "For f(x) = x³ - 6x² + 9x + 1, at which x-value does a local maximum occur?",
                options: ["0", "1", "2", "3"],
                answer: 1,
                explanation: "f'(x) = 3(x - 1)(x - 3). At x = 1, f''(x) = 6x - 12 = -6, so the function has a local maximum there."
            },
            {
                id: "main-math-aod-t05",
                topic: "Optimization",
                difficulty: "Hard",
                question: "A rectangle has perimeter 40 cm. What is its maximum possible area?",
                options: [
                    "80 cm²",
                    "90 cm²",
                    "100 cm²",
                    "120 cm²"
                ],
                answer: 2,
                explanation: "If the sides are x and 20 - x, the area is A = x(20 - x) = 100 - (x - 10)². The maximum area is 100 cm² when both sides are 10 cm."
            },
            {
                id: "main-math-aod-t06",
                topic: "Absolute Maxima and Minima",
                difficulty: "Hard",
                question: "Find the maximum value of f(x) = x³ - 3x on the closed interval [-2, 2].",
                options: ["0", "1", "2", "4"],
                answer: 2,
                explanation: "f'(x) = 3x² - 3, so critical points are x = -1 and x = 1. Evaluate f at -2, -1, 1 and 2 to get -2, 2, -2 and 2. The maximum is 2."
            }
        ]

    },

    "Indefinite Integration": {
        practice: [
            {
                id: "main-math-ii-p01",
                topic: "Power Rule",
                difficulty: "Foundation",
                question: "Evaluate ∫ x⁴ dx.",
                options: [
                    "4x³ + C",
                    "x⁵/5 + C",
                    "5x⁴ + C",
                    "x⁴/4 + C"
                ],
                answer: 1,
                explanation: "Using ∫ xⁿ dx = x^(n+1)/(n+1) + C for n ≠ -1, the result is x⁵/5 + C."
            },
            {
                id: "main-math-ii-p02",
                topic: "Standard Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ cos x dx.",
                options: [
                    "-sin x + C",
                    "sin x + C",
                    "cos x + C",
                    "-cos x + C"
                ],
                answer: 1,
                explanation: "The derivative of sin x is cos x. Therefore ∫ cos x dx = sin x + C."
            },
            {
                id: "main-math-ii-p03",
                topic: "Logarithmic Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ (1/x) dx, where x ≠ 0.",
                options: [
                    "x²/2 + C",
                    "1/x² + C",
                    "ln|x| + C",
                    "-1/x + C"
                ],
                answer: 2,
                explanation: "The standard integral of 1/x is ln|x| + C."
            },
            {
                id: "main-math-ii-p04",
                topic: "Integration by Substitution",
                difficulty: "Medium",
                question: "Evaluate ∫ 2x(x² + 1)³ dx.",
                options: [
                    "(x² + 1)⁴/4 + C",
                    "(x² + 1)³/3 + C",
                    "2(x² + 1)⁴ + C",
                    "(x² + 1)⁴ + C"
                ],
                answer: 0,
                explanation: "Let u = x² + 1, so du = 2x dx. The integral becomes ∫ u³ du = u⁴/4 + C."
            },
            {
                id: "main-math-ii-p05",
                topic: "Exponential Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫ e^(3x) dx.",
                options: [
                    "3e^(3x) + C",
                    "e^(3x)/3 + C",
                    "e^(3x) + C",
                    "e^x/3 + C"
                ],
                answer: 1,
                explanation: "Using ∫ e^(ax) dx = e^(ax)/a + C for a ≠ 0, the answer is e^(3x)/3 + C."
            },
            {
                id: "main-math-ii-p06",
                topic: "Trigonometric Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫ sin²x dx.",
                options: [
                    "x/2 + sin(2x)/4 + C",
                    "x/2 - sin(2x)/4 + C",
                    "sin³x/3 + C",
                    "-cos²x/2 + C"
                ],
                answer: 1,
                explanation: "Use sin²x = (1 - cos2x)/2. Integrating gives x/2 - sin(2x)/4 + C."
            },
            {
                id: "main-math-ii-p07",
                topic: "Integration by Parts",
                difficulty: "Medium",
                question: "Evaluate ∫ x eˣ dx.",
                options: [
                    "xeˣ + C",
                    "eˣ(x - 1) + C",
                    "eˣ(x + 1) + C",
                    "x²eˣ/2 + C"
                ],
                answer: 1,
                explanation: "By integration by parts, take u = x and dv = eˣ dx. Then ∫ xeˣ dx = xeˣ - ∫ eˣ dx = eˣ(x - 1) + C."
            },
            {
                id: "main-math-ii-p08",
                topic: "Partial Fractions",
                difficulty: "Hard",
                question: "Evaluate ∫ 1/(x² - 1) dx, where x ≠ ±1.",
                options: [
                    "ln|x² - 1| + C",
                    "(1/2)ln|(x - 1)/(x + 1)| + C",
                    "(1/2)ln|(x + 1)/(x - 1)| + C",
                    "1/(x² - 1) + C"
                ],
                answer: 1,
                explanation: "Decompose 1/(x² - 1) = (1/2)/(x - 1) - (1/2)/(x + 1). Integrating gives (1/2)ln|(x - 1)/(x + 1)| + C."
            },
            {
                id: "main-math-ii-p09",
                topic: "Integration by Parts",
                difficulty: "Hard",
                question: "Evaluate ∫ x ln x dx for x > 0.",
                options: [
                    "x² ln x + C",
                    "(x²/2)ln x - x²/4 + C",
                    "(x²/2)ln x + x²/4 + C",
                    "ln x + x²/2 + C"
                ],
                answer: 1,
                explanation: "Take u = ln x and dv = x dx. Then ∫ x ln x dx = (x²/2)ln x - (1/2)∫ x dx = (x²/2)ln x - x²/4 + C."
            }
        ],

        test: [
            {
                id: "main-math-ii-t01",
                topic: "Standard Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ (3x² + 2x) dx.",
                options: [
                    "6x + 2 + C",
                    "x³ + x² + C",
                    "3x³ + 2x² + C",
                    "x³ + 2x² + C"
                ],
                answer: 1,
                explanation: "Integrate each term separately: ∫ 3x² dx = x³ and ∫ 2x dx = x²."
            },
            {
                id: "main-math-ii-t02",
                topic: "Trigonometric Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ sec²x dx.",
                options: [
                    "sec x + C",
                    "tan x + C",
                    "cot x + C",
                    "-tan x + C"
                ],
                answer: 1,
                explanation: "Since d/dx(tan x) = sec²x, the integral is tan x + C."
            },
            {
                id: "main-math-ii-t03",
                topic: "Integration by Substitution",
                difficulty: "Medium",
                question: "Evaluate ∫ x/(x² + 4) dx.",
                options: [
                    "ln(x² + 4) + C",
                    "(1/2)ln(x² + 4) + C",
                    "1/(x² + 4) + C",
                    "2ln(x² + 4) + C"
                ],
                answer: 1,
                explanation: "Let u = x² + 4, so du = 2x dx. The integral becomes (1/2)∫ du/u = (1/2)ln(x² + 4) + C."
            },
            {
                id: "main-math-ii-t04",
                topic: "Integration by Parts",
                difficulty: "Medium",
                question: "Evaluate ∫ x cos x dx.",
                options: [
                    "x sin x + cos x + C",
                    "x sin x - cos x + C",
                    "-x sin x + cos x + C",
                    "x cos x + sin x + C"
                ],
                answer: 0,
                explanation: "Using integration by parts with u = x and dv = cos x dx gives x sin x - ∫ sin x dx = x sin x + cos x + C."
            },
            {
                id: "main-math-ii-t05",
                topic: "Inverse Trigonometric Integrals",
                difficulty: "Hard",
                question: "Evaluate ∫ 1/(x² + 9) dx.",
                options: [
                    "tan⁻¹(x/3) + C",
                    "(1/3)tan⁻¹(x/3) + C",
                    "3tan⁻¹(x/3) + C",
                    "ln(x² + 9) + C"
                ],
                answer: 1,
                explanation: "Using ∫ dx/(x² + a²) = (1/a)tan⁻¹(x/a) + C for a > 0, take a = 3 to obtain (1/3)tan⁻¹(x/3) + C."
            },
            {
                id: "main-math-ii-t06",
                topic: "Integration by Parts",
                difficulty: "Hard",
                question: "Evaluate ∫ eˣ sin x dx.",
                options: [
                    "(eˣ/2)(sin x + cos x) + C",
                    "(eˣ/2)(sin x - cos x) + C",
                    "eˣ(sin x - cos x) + C",
                    "(eˣ/2)(cos x - sin x) + C"
                ],
                answer: 1,
                explanation: "Applying integration by parts twice and solving for the original integral gives ∫ eˣ sin x dx = (eˣ/2)(sin x - cos x) + C."
            }
        ]

    },

    "Definite Integration": {
        practice: [
            {
                id: "main-math-di-p01",
                topic: "Basic Definite Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫₀² x dx.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The antiderivative of x is x²/2. Evaluating from 0 to 2 gives 4/2 - 0 = 2."
            },
            {
                id: "main-math-di-p02",
                topic: "Fundamental Theorem of Calculus",
                difficulty: "Foundation",
                question: "Evaluate ∫₀¹ 3x² dx.",
                options: ["1", "2", "3", "1/3"],
                answer: 0,
                explanation: "The antiderivative of 3x² is x³. Evaluating from 0 to 1 gives 1."
            },
            {
                id: "main-math-di-p03",
                topic: "Trigonometric Definite Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫₀^(π/2) cos x dx.",
                options: ["0", "1", "π/2", "2"],
                answer: 1,
                explanation: "The antiderivative of cos x is sin x. Thus sin(π/2) - sin(0) = 1."
            },
            {
                id: "main-math-di-p04",
                topic: "Properties of Definite Integrals",
                difficulty: "Medium",
                question: "If ∫₁⁴ f(x) dx = 7, find ∫₄¹ f(x) dx.",
                options: ["7", "-7", "0", "14"],
                answer: 1,
                explanation: "Reversing the limits changes the sign of a definite integral. Therefore ∫₄¹ f(x) dx = -7."
            },
            {
                id: "main-math-di-p05",
                topic: "Even and Odd Functions",
                difficulty: "Medium",
                question: "Evaluate ∫₋₂² x³ dx.",
                options: ["-4", "0", "4", "8"],
                answer: 1,
                explanation: "x³ is an odd function. The integral of an odd function over a symmetric interval [-a, a] is zero."
            },
            {
                id: "main-math-di-p06",
                topic: "Integration by Substitution",
                difficulty: "Medium",
                question: "Evaluate ∫₀¹ 2x(x² + 1) dx.",
                options: ["1", "3/2", "2", "5/2"],
                answer: 1,
                explanation: "Let u = x² + 1, so du = 2x dx. The limits become 1 and 2. Thus the integral is ∫₁² u du = (4 - 1)/2 = 3/2."
            },
            {
                id: "main-math-di-p07",
                topic: "Definite Integral Properties",
                difficulty: "Medium",
                question: "Evaluate ∫₀^π sin x dx.",
                options: ["0", "1", "2", "π"],
                answer: 2,
                explanation: "The antiderivative is -cos x. Evaluating gives -cosπ + cos0 = 1 + 1 = 2."
            },
            {
                id: "main-math-di-p08",
                topic: "Symmetry Properties",
                difficulty: "Hard",
                question: "Evaluate ∫₀^π x sin x dx.",
                options: ["π/2", "π", "2π", "π²/2"],
                answer: 1,
                explanation: "Integration by parts gives ∫ x sin x dx = -x cos x + sin x. Evaluating from 0 to π gives π."
            },
            {
                id: "main-math-di-p09",
                topic: "Special Properties",
                difficulty: "Hard",
                question: "Evaluate ∫₀^(π/2) sin x/(sin x + cos x) dx.",
                options: ["π/8", "π/4", "π/2", "1"],
                answer: 1,
                explanation: "Let I be the given integral. Replacing x with π/2 - x gives I = ∫₀^(π/2) cos x/(sin x + cos x) dx. Adding both forms gives 2I = ∫₀^(π/2) 1 dx = π/2. Hence I = π/4."
            }
        ],

        test: [
            {
                id: "main-math-di-t01",
                topic: "Basic Definite Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫₁³ 2x dx.",
                options: ["4", "6", "8", "10"],
                answer: 2,
                explanation: "The antiderivative of 2x is x². Evaluating from 1 to 3 gives 9 - 1 = 8."
            },
            {
                id: "main-math-di-t02",
                topic: "Trigonometric Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫₀^(π/2) sin x dx.",
                options: ["0", "1", "2", "π/2"],
                answer: 1,
                explanation: "The antiderivative of sin x is -cos x. Evaluating gives -cos(π/2) + cos0 = 1."
            },
            {
                id: "main-math-di-t03",
                topic: "Even Functions",
                difficulty: "Medium",
                question: "Evaluate ∫₋₁¹ x² dx.",
                options: ["0", "1/3", "2/3", "1"],
                answer: 2,
                explanation: "Since x² is even, the integral is 2∫₀¹ x² dx = 2[x³/3]₀¹ = 2/3."
            },
            {
                id: "main-math-di-t04",
                topic: "Exponential Definite Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫₀^(ln 2) eˣ dx.",
                options: ["1", "2", "ln 2", "3"],
                answer: 0,
                explanation: "The antiderivative is eˣ. Evaluating gives e^(ln 2) - e⁰ = 2 - 1 = 1."
            },
            {
                id: "main-math-di-t05",
                topic: "Definite Integral Properties",
                difficulty: "Hard",
                question: "Evaluate ∫₀^π x cos x dx.",
                options: ["-2", "-1", "0", "2"],
                answer: 0,
                explanation: "Integration by parts gives ∫ x cos x dx = x sin x + cos x. Evaluating from 0 to π gives -1 - 1 = -2."
            },

            {
                id: "main-math-di-t06",
                topic: "Symmetry and Substitution",
                difficulty: "Hard",
                question: "Evaluate ∫₀^(π/2) sin²x/(sin x + cos x) dx.",
                options: [
                    "π/4",
                    "√2 ln(1 + √2)/2",
                    "π/2 - 1",
                    "1/2"
                ],
                answer: 1,
                explanation: "Let I be the given integral. By substituting x with π/2 - x, I also equals the integral of cos²x/(sin x + cos x) over [0, π/2]. Adding the two forms gives 2I = ∫₀^(π/2) 1/(sin x + cos x) dx = √2 ln(1 + √2). Therefore I = √2 ln(1 + √2)/2."
            }

        ]

    },

    "Area Under Curves": {
        practice: [
            {
                id: "main-math-auc-p01",
                topic: "Area Under a Straight Line",
                difficulty: "Foundation",
                question: "Find the area bounded by y = x, the x-axis, x = 0 and x = 2.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Area = ∫₀² x dx = [x²/2]₀² = 2 square units."
            },
            {
                id: "main-math-auc-p02",
                topic: "Area Under a Parabola",
                difficulty: "Foundation",
                question: "Find the area bounded by y = x², the x-axis, x = 0 and x = 2.",
                options: ["4/3", "2", "8/3", "4"],
                answer: 2,
                explanation: "Area = ∫₀² x² dx = [x³/3]₀² = 8/3 square units."
            },
            {
                id: "main-math-auc-p03",
                topic: "Area Bounded by a Curve",
                difficulty: "Foundation",
                question: "Find the area under y = 4 - x² from x = 0 to x = 2.",
                options: ["8/3", "4", "16/3", "8"],
                answer: 2,
                explanation: "The curve is above the x-axis on [0, 2]. Area = ∫₀² (4 - x²) dx = [4x - x³/3]₀² = 8 - 8/3 = 16/3."
            },
            {
                id: "main-math-auc-p04",
                topic: "Area Between a Curve and the X-Axis",
                difficulty: "Medium",
                question: "Find the area enclosed by y = 2x - x² and the x-axis.",
                options: ["2/3", "1", "4/3", "8/3"],
                answer: 2,
                explanation: "The curve meets the x-axis at x = 0 and x = 2 and is nonnegative between them. Area = ∫₀² (2x - x²) dx = [x² - x³/3]₀² = 4/3."
            },
            {
                id: "main-math-auc-p05",
                topic: "Area Between Two Curves",
                difficulty: "Medium",
                question: "Find the area enclosed between y = x and y = x².",
                options: ["1/3", "1/6", "1/2", "2/3"],
                answer: 1,
                explanation: "The curves intersect at x = 0 and x = 1. Since x ≥ x² on [0, 1], area = ∫₀¹ (x - x²) dx = 1/2 - 1/3 = 1/6."
            },
            {
                id: "main-math-auc-p06",
                topic: "Symmetry of Curves",
                difficulty: "Medium",
                question: "Find the area enclosed between y = 4 - x² and the x-axis.",
                options: ["16/3", "8", "32/3", "16"],
                answer: 2,
                explanation: "The x-intercepts are -2 and 2. Area = ∫₋₂² (4 - x²) dx = 2∫₀² (4 - x²) dx = 32/3."
            },
            {
                id: "main-math-auc-p07",
                topic: "Area Below the X-Axis",
                difficulty: "Medium",
                question: "Find the geometric area between y = x² - 2x and the x-axis from x = 0 to x = 2.",
                options: ["-4/3", "2/3", "4/3", "8/3"],
                answer: 2,
                explanation: "The curve lies below the x-axis for 0 < x < 2. Geometric area = ∫₀² (2x - x²) dx = 4/3. Area is nonnegative."
            },
            {
                id: "main-math-auc-p08",
                topic: "Area of a Circle",
                difficulty: "Hard",
                question: "Find the area bounded by y = √(4 - x²), the x-axis, x = 0 and x = 2.",
                options: ["π/2", "π", "2π", "4π"],
                answer: 1,
                explanation: "The curve is the upper semicircle of x² + y² = 4, with radius 2. The specified region is a quarter circle. Area = π(2²)/4 = π."
            },
            {
                id: "main-math-auc-p09",
                topic: "Area Between Two Curves",
                difficulty: "Hard",
                question: "Find the area enclosed by y = 2 and y = x².",
                options: [
                    "4√2/3",
                    "2√2",
                    "8√2/3",
                    "4√2"
                ],
                answer: 2,
                explanation: "The curves intersect at x = ±√2. Area = ∫₋√2^√2 (2 - x²) dx = 2[2x - x³/3]₀^√2 = 8√2/3."
            }
        ],

        test: [
            {
                id: "main-math-auc-t01",
                topic: "Area Under a Line",
                difficulty: "Foundation",
                question: "Find the area under y = 3x from x = 0 to x = 2.",
                options: ["3", "4", "6", "12"],
                answer: 2,
                explanation: "Area = ∫₀² 3x dx = [3x²/2]₀² = 6."
            },
            {
                id: "main-math-auc-t02",
                topic: "Area Under a Parabola",
                difficulty: "Foundation",
                question: "Find the area under y = 9 - x² from x = 0 to x = 3.",
                options: ["9", "12", "18", "27"],
                answer: 2,
                explanation: "The function is nonnegative on [0, 3]. Area = ∫₀³ (9 - x²) dx = [9x - x³/3]₀³ = 27 - 9 = 18."
            },
            {
                id: "main-math-auc-t03",
                topic: "Absolute Value Functions",
                difficulty: "Medium",
                question: "Find the area between y = |x| and the x-axis from x = -2 to x = 2.",
                options: ["2", "4", "6", "8"],
                answer: 1,
                explanation: "The function is even, so area = 2∫₀² x dx = 2(2) = 4."
            },
            {
                id: "main-math-auc-t04",
                topic: "Area Enclosed by a Parabola",
                difficulty: "Medium",
                question: "Find the area enclosed between y = 4x - x² and the x-axis.",
                options: ["16/3", "8", "32/3", "16"],
                answer: 2,
                explanation: "The x-intercepts are 0 and 4. The curve is nonnegative between them. Area = ∫₀⁴ (4x - x²) dx = [2x² - x³/3]₀⁴ = 32/3."
            },
            {
                id: "main-math-auc-t05",
                topic: "Area Between a Line and a Parabola",
                difficulty: "Hard",
                question: "Find the area enclosed by y = x² and y = 4x - 3.",
                options: ["2/3", "1", "4/3", "8/3"],
                answer: 2,
                explanation: "Solve x² = 4x - 3 to get x = 1 and x = 3. The line is above the parabola between these points. Area = ∫₁³ (4x - 3 - x²) dx = 4/3."
            },
            {
                id: "main-math-auc-t06",
                topic: "Area of a Semicircle",
                difficulty: "Hard",
                question: "Find the area enclosed by y = √(9 - x²) and the x-axis.",
                options: [
                    "9π/4",
                    "9π/2",
                    "9π",
                    "18π"
                ],
                answer: 1,
                explanation: "The curve represents the upper semicircle of x² + y² = 9. Its radius is 3. The enclosed area is (1/2)π(3²) = 9π/2."
            }
        ]

    },

    "Differential Equations": {
        practice: [
            {
                id: "main-math-de-p01",
                topic: "Order of Differential Equations",
                difficulty: "Foundation",
                question: "Find the order of the differential equation d³y/dx³ + 2(dy/dx) = 0.",
                options: ["1", "2", "3", "4"],
                answer: 2,
                explanation: "The highest-order derivative is d³y/dx³, so the order is 3."
            },
            {
                id: "main-math-de-p02",
                topic: "Degree of Differential Equations",
                difficulty: "Foundation",
                question: "Find the degree of (d²y/dx²)³ + (dy/dx)² = 0.",
                options: ["1", "2", "3", "6"],
                answer: 2,
                explanation: "The equation is polynomial in its derivatives. The highest-order derivative is d²y/dx², raised to the power 3."
            },
            {
                id: "main-math-de-p03",
                topic: "Basic Differential Equations",
                difficulty: "Foundation",
                question: "Solve dy/dx = 4x.",
                options: [
                    "y = 4x² + C",
                    "y = 2x² + C",
                    "y = x⁴ + C",
                    "y = 4 + C"
                ],
                answer: 1,
                explanation: "Integrating both sides gives y = ∫4x dx = 2x² + C."
            },
            {
                id: "main-math-de-p04",
                topic: "Separation of Variables",
                difficulty: "Medium",
                question: "Solve dy/dx = 2xy.",
                options: [
                    "y = Ce^(2x)",
                    "y = Ce^(x²)",
                    "y = Cx²",
                    "y = Ce^x"
                ],
                answer: 1,
                explanation: "Separate variables: dy/y = 2x dx. Integration gives ln|y| = x² + C₁, so y = Ce^(x²), including y = 0."
            },
            {
                id: "main-math-de-p05",
                topic: "Initial Value Problems",
                difficulty: "Medium",
                question: "If dy/dx = 3x² and y(0) = 2, find y(1).",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Integrating gives y = x³ + C. Since y(0) = 2, C = 2. Thus y(1) = 3."
            },
            {
                id: "main-math-de-p06",
                topic: "Linear Differential Equations",
                difficulty: "Medium",
                question: "Find the integrating factor of dy/dx + 3y = x.",
                options: ["e^x", "e^(3x)", "e^(-3x)", "3x"],
                answer: 1,
                explanation: "For dy/dx + P(x)y = Q(x), the integrating factor is e^(∫P(x)dx). Here P(x) = 3, giving e^(3x)."
            },
            {
                id: "main-math-de-p07",
                topic: "Exponential Solutions",
                difficulty: "Medium",
                question: "Solve dy/dx = -2y with y(0) = 5.",
                options: [
                    "y = 5e^(2x)",
                    "y = 5e^(-2x)",
                    "y = -2x + 5",
                    "y = 5 - 2e^x"
                ],
                answer: 1,
                explanation: "The general solution is y = Ce^(-2x). Using y(0) = 5 gives C = 5."
            },
            {
                id: "main-math-de-p08",
                topic: "Linear Differential Equations",
                difficulty: "Hard",
                question: "Solve dy/dx + y = e^x.",
                options: [
                    "y = e^x + Ce^(-x)",
                    "y = e^x/2 + Ce^(-x)",
                    "y = e^(-x)/2 + Ce^x",
                    "y = xe^x + C"
                ],
                answer: 1,
                explanation: "The integrating factor is e^x. Thus d(ye^x)/dx = e^(2x). Integrating gives ye^x = e^(2x)/2 + C."
            },
            {
                id: "main-math-de-p09",
                topic: "Formation of Differential Equations",
                difficulty: "Hard",
                question: "Which differential equation represents the family y = Cx²?",
                options: [
                    "x(dy/dx) - y = 0",
                    "x(dy/dx) - 2y = 0",
                    "dy/dx - 2x = 0",
                    "x(dy/dx) + 2y = 0"
                ],
                answer: 1,
                explanation: "Differentiate y = Cx² to get dy/dx = 2Cx. Multiplying by x gives x(dy/dx) = 2Cx² = 2y."
            }
        ],
        test: [
            {
                id: "main-math-de-t01",
                topic: "Order and Degree",
                difficulty: "Foundation",
                question: "Find the order and degree of (d²y/dx²)² + dy/dx = 0.",
                options: ["2 and 2", "2 and 1", "1 and 2", "1 and 1"],
                answer: 0,
                explanation: "The highest-order derivative is the second derivative, and its power is 2. Thus order = 2 and degree = 2."
            },
            {
                id: "main-math-de-t02",
                topic: "Basic Solutions",
                difficulty: "Foundation",
                question: "Solve dy/dx = cos x.",
                options: [
                    "y = cos x + C",
                    "y = -sin x + C",
                    "y = sin x + C",
                    "y = tan x + C"
                ],
                answer: 2,
                explanation: "Integrating cos x gives sin x + C."
            },
            {
                id: "main-math-de-t03",
                topic: "Separation of Variables",
                difficulty: "Medium",
                question: "Solve dy/dx = x/y for y ≠ 0.",
                options: [
                    "y² = x² + C",
                    "y = x² + C",
                    "y² = 2x + C",
                    "y = x + C"
                ],
                answer: 0,
                explanation: "Separate variables: y dy = x dx. Integration gives y²/2 = x²/2 + C₁, or y² = x² + C."
            },
            {
                id: "main-math-de-t04",
                topic: "Initial Value Problems",
                difficulty: "Medium",
                question: "If dy/dx = 2y and y(0) = 3, find y(1).",
                options: ["3e", "6e", "3e²", "6e²"],
                answer: 2,
                explanation: "The solution is y = Ce^(2x). From y(0) = 3, C = 3. Therefore y(1) = 3e²."
            },
            {
                id: "main-math-de-t05",
                topic: "Linear Differential Equations",
                difficulty: "Hard",
                question: "Solve dy/dx + 2y = 4.",
                options: [
                    "y = 4 + Ce^(-2x)",
                    "y = 2 + Ce^(-2x)",
                    "y = 2 + Ce^(2x)",
                    "y = 4x + C"
                ],
                answer: 1,
                explanation: "A constant particular solution is y = 2. The homogeneous solution is Ce^(-2x). Therefore y = 2 + Ce^(-2x)."
            },
            {
                id: "main-math-de-t06",
                topic: "Formation of Differential Equations",
                difficulty: "Hard",
                question: "Eliminate the arbitrary constant from y = Ce^(3x).",
                options: [
                    "dy/dx = y",
                    "dy/dx = 2y",
                    "dy/dx = 3y",
                    "dy/dx = 3x"
                ],
                answer: 2,
                explanation: "Differentiating gives dy/dx = 3Ce^(3x). Since Ce^(3x) = y, we obtain dy/dx = 3y."
            }
        ]
    },

    "Straight Lines": {
        practice: [
            {
                id: "main-math-sl-p01",
                topic: "Slope of a Line",
                difficulty: "Foundation",
                question: "Find the slope of the line passing through (1, 2) and (3, 6).",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Slope = (6 - 2)/(3 - 1) = 4/2 = 2."
            },
            {
                id: "main-math-sl-p02",
                topic: "Slope-Intercept Form",
                difficulty: "Foundation",
                question: "Find the slope of 3x - 2y + 6 = 0.",
                options: ["-3/2", "3/2", "2/3", "-2/3"],
                answer: 1,
                explanation: "Rearranging gives y = (3/2)x + 3. The slope is 3/2."
            },
            {
                id: "main-math-sl-p03",
                topic: "Equation of a Line",
                difficulty: "Foundation",
                question: "Find the equation of the line with slope 2 passing through (0, 3).",
                options: [
                    "y = 2x + 3",
                    "y = 3x + 2",
                    "y = 2x - 3",
                    "y = -2x + 3"
                ],
                answer: 0,
                explanation: "Using y = mx + c, slope m = 2 and y-intercept c = 3 give y = 2x + 3."
            },
            {
                id: "main-math-sl-p04",
                topic: "Parallel Lines",
                difficulty: "Medium",
                question: "Which line is parallel to 2x + 3y = 5?",
                options: [
                    "3x + 2y = 1",
                    "2x + 3y = 7",
                    "2x - 3y = 7",
                    "3x - 2y = 5"
                ],
                answer: 1,
                explanation: "Parallel lines have equal slopes. Both 2x + 3y = 5 and 2x + 3y = 7 have slope -2/3."
            },
            {
                id: "main-math-sl-p05",
                topic: "Perpendicular Lines",
                difficulty: "Medium",
                question: "Find the slope of a line perpendicular to y = 4x + 1.",
                options: ["4", "-4", "1/4", "-1/4"],
                answer: 3,
                explanation: "The product of slopes of perpendicular nonvertical lines is -1. Thus the slope is -1/4."
            },
            {
                id: "main-math-sl-p06",
                topic: "Distance from a Point to a Line",
                difficulty: "Medium",
                question: "Find the distance from (0, 0) to the line 3x + 4y - 10 = 0.",
                options: ["1", "2", "3", "5"],
                answer: 1,
                explanation: "Distance = |3(0) + 4(0) - 10|/√(3² + 4²) = 10/5 = 2."
            },
            {
                id: "main-math-sl-p07",
                topic: "Angle Between Lines",
                difficulty: "Medium",
                question: "Find the acute angle between y = x and y = -x.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 3,
                explanation: "Their slopes are 1 and -1. Since their product is -1, the lines are perpendicular."
            },
            {
                id: "main-math-sl-p08",
                topic: "Intercept Form",
                difficulty: "Hard",
                question: "Find the area of the triangle formed by 2x + 3y = 6 and the coordinate axes.",
                options: ["3", "6", "9", "12"],
                answer: 0,
                explanation: "The x-intercept is 3 and the y-intercept is 2. Triangle area = (1/2)(3)(2) = 3."
            },
            {
                id: "main-math-sl-p09",
                topic: "Intersection of Lines",
                difficulty: "Hard",
                question: "Find the point of intersection of 2x + y = 7 and x - y = 2.",
                options: ["(2, 3)", "(3, 1)", "(1, 3)", "(4, -1)"],
                answer: 1,
                explanation: "Adding the equations gives 3x = 9, so x = 3. Then y = 7 - 6 = 1."
            }
        ],
        test: [
            {
                id: "main-math-sl-t01",
                topic: "Slope",
                difficulty: "Foundation",
                question: "Find the slope of the line through (2, 5) and (4, 9).",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Slope = (9 - 5)/(4 - 2) = 2."
            },
            {
                id: "main-math-sl-t02",
                topic: "Equation of a Line",
                difficulty: "Foundation",
                question: "Find the equation of the horizontal line passing through (3, 4).",
                options: ["x = 3", "y = 3", "x = 4", "y = 4"],
                answer: 3,
                explanation: "Every point on a horizontal line has the same y-coordinate. Therefore y = 4."
            },
            {
                id: "main-math-sl-t03",
                topic: "Distance Formula",
                difficulty: "Medium",
                question: "Find the distance between (1, 2) and (4, 6).",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "Distance = √[(4 - 1)² + (6 - 2)²] = √(9 + 16) = 5."
            },
            {
                id: "main-math-sl-t04",
                topic: "Perpendicular Lines",
                difficulty: "Medium",
                question: "Which line is perpendicular to 2x - y + 3 = 0?",
                options: [
                    "2x + y = 1",
                    "x + 2y = 4",
                    "2x - y = 5",
                    "x - 2y = 1"
                ],
                answer: 1,
                explanation: "The given line has slope 2. A perpendicular line must have slope -1/2. The line x + 2y = 4 has slope -1/2."
            },
            {
                id: "main-math-sl-t05",
                topic: "Distance Between Parallel Lines",
                difficulty: "Hard",
                question: "Find the distance between 3x + 4y + 2 = 0 and 3x + 4y - 8 = 0.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "For parallel lines ax + by + c₁ = 0 and ax + by + c₂ = 0, distance = |c₁ - c₂|/√(a² + b²) = 10/5 = 2."
            },
            {
                id: "main-math-sl-t06",
                topic: "Angle Between Lines",
                difficulty: "Hard",
                question: "Find the acute angle between y = 0 and y = √3x.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 2,
                explanation: "The first line has inclination 0°, and the second has slope √3, corresponding to inclination 60°. The acute angle is 60°."
            }
        ]
    },

    "Circles": {
        practice: [
            {
                id: "main-math-cir-p01",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the radius of x² + y² = 25.",
                options: ["3", "4", "5", "25"],
                answer: 2,
                explanation: "The standard equation is x² + y² = r². Therefore r = √25 = 5."
            },
            {
                id: "main-math-cir-p02",
                topic: "Centre and Radius",
                difficulty: "Foundation",
                question: "Find the centre of (x - 2)² + (y + 3)² = 16.",
                options: ["(2, 3)", "(-2, 3)", "(2, -3)", "(-2, -3)"],
                answer: 2,
                explanation: "Comparing with (x - h)² + (y - k)² = r² gives centre (h, k) = (2, -3)."
            },
            {
                id: "main-math-cir-p03",
                topic: "Equation of a Circle",
                difficulty: "Foundation",
                question: "Find the equation of a circle with centre (0, 0) and radius 3.",
                options: [
                    "x² + y² = 3",
                    "x² + y² = 6",
                    "x² + y² = 9",
                    "x² - y² = 9"
                ],
                answer: 2,
                explanation: "For a circle centred at the origin, x² + y² = r² = 9."
            },
            {
                id: "main-math-cir-p04",
                topic: "General Equation of a Circle",
                difficulty: "Medium",
                question: "Find the centre of x² + y² - 4x + 6y - 12 = 0.",
                options: ["(2, -3)", "(-2, 3)", "(4, -6)", "(-4, 6)"],
                answer: 0,
                explanation: "Completing the squares gives (x - 2)² + (y + 3)² = 25. The centre is (2, -3)."
            },
            {
                id: "main-math-cir-p05",
                topic: "Radius from General Equation",
                difficulty: "Medium",
                question: "Find the radius of x² + y² - 6x - 8y = 0.",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "Completing the squares gives (x - 3)² + (y - 4)² = 25. Therefore the radius is 5."
            },
            {
                id: "main-math-cir-p06",
                topic: "Tangent to a Circle",
                difficulty: "Medium",
                question: "Find the tangent to x² + y² = 25 at the point (3, 4).",
                options: [
                    "3x + 4y = 5",
                    "3x + 4y = 25",
                    "4x + 3y = 25",
                    "3x - 4y = 25"
                ],
                answer: 1,
                explanation: "For x² + y² = r², the tangent at (x₁, y₁) is xx₁ + yy₁ = r². Hence 3x + 4y = 25."
            },
            {
                id: "main-math-cir-p07",
                topic: "Position of a Point",
                difficulty: "Medium",
                question: "Where does the point (2, 2) lie relative to x² + y² = 16?",
                options: ["Inside", "On", "Outside", "At the centre"],
                answer: 0,
                explanation: "For (2, 2), x² + y² = 8, which is less than 16. Thus the point lies inside the circle."
            },
            {
                id: "main-math-cir-p08",
                topic: "Length of Tangent",
                difficulty: "Hard",
                question: "Find the length of the tangent from (5, 0) to x² + y² = 9.",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "The distance from the point to the centre is 5 and the radius is 3. Tangent length = √(5² - 3²) = 4."
            },
            {
                id: "main-math-cir-p09",
                topic: "Circle with Diameter",
                difficulty: "Hard",
                question: "Find the equation of the circle having (0, 0) and (4, 0) as endpoints of a diameter.",
                options: [
                    "x² + y² = 16",
                    "x² + y² - 4x = 0",
                    "x² + y² + 4x = 0",
                    "x² + y² - 4y = 0"
                ],
                answer: 1,
                explanation: "The centre is (2, 0) and radius is 2. Thus (x - 2)² + y² = 4, or x² + y² - 4x = 0."
            }
        ],
        test: [
            {
                id: "main-math-cir-t01",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the diameter of x² + y² = 49.",
                options: ["7", "14", "21", "49"],
                answer: 1,
                explanation: "The radius is √49 = 7, so the diameter is 14."
            },
            {
                id: "main-math-cir-t02",
                topic: "Centre of a Circle",
                difficulty: "Foundation",
                question: "Find the centre of (x + 1)² + (y - 4)² = 9.",
                options: ["(1, 4)", "(-1, 4)", "(1, -4)", "(-1, -4)"],
                answer: 1,
                explanation: "The centre is (-1, 4), obtained by comparing with the standard form."
            },
            {
                id: "main-math-cir-t03",
                topic: "General Equation",
                difficulty: "Medium",
                question: "Find the radius of x² + y² + 2x - 4y - 4 = 0.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Completing squares gives (x + 1)² + (y - 2)² = 9. Hence the radius is 3."
            },
            {
                id: "main-math-cir-t04",
                topic: "Tangent Equation",
                difficulty: "Medium",
                question: "Find the tangent to x² + y² = 10 at (1, 3).",
                options: [
                    "x + 3y = 10",
                    "3x + y = 10",
                    "x - 3y = 10",
                    "x + 3y = 5"
                ],
                answer: 0,
                explanation: "Using xx₁ + yy₁ = r² gives x + 3y = 10."
            },
            {
                id: "main-math-cir-t05",
                topic: "Tangent Length",
                difficulty: "Hard",
                question: "Find the length of a tangent from (0, 5) to x² + y² = 16.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "The point is 5 units from the centre and the radius is 4. Tangent length = √(25 - 16) = 3."
            },
            {
                id: "main-math-cir-t06",
                topic: "Circle Through a Point",
                difficulty: "Hard",
                question: "A circle has centre (2, -1) and passes through (5, 3). Find its radius.",
                options: ["3", "4", "5", "6"],
                answer: 2,
                explanation: "Radius = √[(5 - 2)² + (3 + 1)²] = √(9 + 16) = 5."
            }
        ]
    },

    "Parabola": {
        practice: [
            {
                id: "main-math-par-p01",
                topic: "Standard Parabola",
                difficulty: "Foundation",
                question: "Find the focus of y² = 8x.",
                options: ["(1, 0)", "(2, 0)", "(4, 0)", "(0, 2)"],
                answer: 1,
                explanation: "Compare y² = 8x with y² = 4ax. Then a = 2, so the focus is (2, 0)."
            },
            {
                id: "main-math-par-p02",
                topic: "Directrix",
                difficulty: "Foundation",
                question: "Find the directrix of y² = 12x.",
                options: ["x = 3", "x = -3", "y = 3", "y = -3"],
                answer: 1,
                explanation: "Here 4a = 12, so a = 3. The directrix is x = -a = -3."
            },
            {
                id: "main-math-par-p03",
                topic: "Vertex",
                difficulty: "Foundation",
                question: "Find the vertex of (y - 2)² = 4(x - 3).",
                options: ["(2, 3)", "(3, 2)", "(-3, 2)", "(3, -2)"],
                answer: 1,
                explanation: "The standard translated form (y - k)² = 4a(x - h) has vertex (h, k) = (3, 2)."
            },
            {
                id: "main-math-par-p04",
                topic: "Length of Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of y² = 16x.",
                options: ["4", "8", "16", "32"],
                answer: 2,
                explanation: "For y² = 4ax, the latus rectum length is 4a. Here 4a = 16."
            },
            {
                id: "main-math-par-p05",
                topic: "Focus of a Vertical Parabola",
                difficulty: "Medium",
                question: "Find the focus of x² = -12y.",
                options: ["(0, 3)", "(0, -3)", "(3, 0)", "(-3, 0)"],
                answer: 1,
                explanation: "Compare x² = -12y with x² = 4ay. Then a = -3, so the focus is (0, -3)."
            },
            {
                id: "main-math-par-p06",
                topic: "Tangent to a Parabola",
                difficulty: "Medium",
                question: "Find the tangent to y² = 8x at the point (2, 4).",
                options: [
                    "y = x + 2",
                    "y = 2x",
                    "y = x - 2",
                    "y = 2x + 4"
                ],
                answer: 0,
                explanation: "For y² = 4ax, the tangent at (x₁, y₁) is yy₁ = 2a(x + x₁). Here a = 2, giving 4y = 4(x + 2), so y = x + 2."
            },
            {
                id: "main-math-par-p07",
                topic: "Equation from Focus",
                difficulty: "Medium",
                question: "Find the equation of the parabola with vertex (0, 0) and focus (0, 2).",
                options: [
                    "y² = 8x",
                    "x² = 8y",
                    "x² = -8y",
                    "y² = -8x"
                ],
                answer: 1,
                explanation: "The parabola opens upward with a = 2. Its equation is x² = 4ay = 8y."
            },
            {
                id: "main-math-par-p08",
                topic: "Focal Chord",
                difficulty: "Hard",
                question: "Find the length of the latus rectum of x² = -20y.",
                options: ["5", "10", "20", "40"],
                answer: 2,
                explanation: "For x² = 4ay, the latus rectum length is |4a|. Here 4a = -20, so the length is 20."
            },
            {
                id: "main-math-par-p09",
                topic: "Parametric Coordinates",
                difficulty: "Hard",
                question: "Find the point on y² = 12x corresponding to parameter t = 2 in the standard parametrization (at², 2at).",
                options: ["(6, 12)", "(12, 12)", "(12, 6)", "(3, 12)"],
                answer: 1,
                explanation: "Since 4a = 12, a = 3. For t = 2, x = at² = 3(4) = 12 and y = 2at = 2(3)(2) = 12."
            }
        ],
        test: [
            {
                id: "main-math-par-t01",
                topic: "Focus",
                difficulty: "Foundation",
                question: "Find the focus of y² = 20x.",
                options: ["(4, 0)", "(5, 0)", "(10, 0)", "(0, 5)"],
                answer: 1,
                explanation: "For y² = 4ax, 4a = 20 gives a = 5. The focus is (5, 0)."
            },
            {
                id: "main-math-par-t02",
                topic: "Directrix",
                difficulty: "Foundation",
                question: "Find the directrix of x² = 16y.",
                options: ["y = 4", "y = -4", "x = 4", "x = -4"],
                answer: 1,
                explanation: "Here a = 4, so the directrix is y = -4."
            },
            {
                id: "main-math-par-t03",
                topic: "Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of y² = -24x.",
                options: ["6", "12", "24", "48"],
                answer: 2,
                explanation: "The length is |4a| = 24."
            },
            {
                id: "main-math-par-t04",
                topic: "Vertex and Focus",
                difficulty: "Medium",
                question: "Find the focus of (y + 1)² = 8(x - 2).",
                options: ["(2, -1)", "(4, -1)", "(0, -1)", "(2, 1)"],
                answer: 1,
                explanation: "The vertex is (2, -1) and 4a = 8, so a = 2. The focus is (2 + 2, -1) = (4, -1)."
            },
            {
                id: "main-math-par-t05",
                topic: "Tangent Equation",
                difficulty: "Hard",
                question: "Find the tangent to y² = 4x at the point (1, 2).",
                options: [
                    "y = x + 1",
                    "y = 2x",
                    "y = x - 1",
                    "y = 2x + 1"
                ],
                answer: 0,
                explanation: "Here a = 1. The tangent formula yy₁ = 2a(x + x₁) gives 2y = 2(x + 1), or y = x + 1."
            },
            {
                id: "main-math-par-t06",
                topic: "Parametric Coordinates",
                difficulty: "Hard",
                question: "For y² = 16x, find the point corresponding to t = -1 in the standard parametrization (at², 2at).",
                options: ["(4, -8)", "(4, 8)", "(-4, 8)", "(-4, -8)"],
                answer: 0,
                explanation: "Since a = 4, x = at² = 4 and y = 2at = 2(4)(-1) = -8. The point is (4, -8)."
            }
        ]

    },

    "Ellipse": {
        practice: [
            {
                id: "main-math-ell-p01",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the length of the semi-major axis of x²/25 + y²/9 = 1.",
                options: ["3", "4", "5", "25"],
                answer: 2,
                explanation: "The larger denominator is 25, so a² = 25 and a = 5."
            },
            {
                id: "main-math-ell-p02",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of x²/25 + y²/9 = 1.",
                options: [
                    "(±3, 0)",
                    "(±4, 0)",
                    "(0, ±4)",
                    "(±5, 0)"
                ],
                answer: 1,
                explanation: "For a horizontal ellipse, c² = a² - b² = 25 - 9 = 16. Thus c = 4 and the foci are (±4, 0)."
            },
            {
                id: "main-math-ell-p03",
                topic: "Eccentricity",
                difficulty: "Foundation",
                question: "Find the eccentricity of x²/16 + y²/9 = 1.",
                options: ["3/4", "√7/4", "√7/3", "1"],
                answer: 1,
                explanation: "a = 4 and c = √(16 - 9) = √7. Hence eccentricity e = c/a = √7/4."
            },
            {
                id: "main-math-ell-p04",
                topic: "Major Axis",
                difficulty: "Medium",
                question: "Find the length of the major axis of x²/36 + y²/16 = 1.",
                options: ["4", "6", "8", "12"],
                answer: 3,
                explanation: "The semi-major axis is a = √36 = 6. Therefore the major axis length is 2a = 12."
            },
            {
                id: "main-math-ell-p05",
                topic: "Minor Axis",
                difficulty: "Medium",
                question: "Find the length of the minor axis of x²/49 + y²/25 = 1.",
                options: ["5", "7", "10", "14"],
                answer: 2,
                explanation: "The semi-minor axis is b = √25 = 5, so the minor axis length is 2b = 10."
            },
            {
                id: "main-math-ell-p06",
                topic: "Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of x²/25 + y²/16 = 1.",
                options: ["16/5", "25/8", "32/5", "8"],
                answer: 2,
                explanation: "The latus rectum length is 2b²/a. With a = 5 and b² = 16, it equals 32/5."
            },
            {
                id: "main-math-ell-p07",
                topic: "Vertices",
                difficulty: "Medium",
                question: "Find the vertices on the major axis of x²/9 + y²/25 = 1.",
                options: [
                    "(±3, 0)",
                    "(0, ±3)",
                    "(±5, 0)",
                    "(0, ±5)"
                ],
                answer: 3,
                explanation: "The major axis is vertical because 25 is under y². Its semi-major length is 5, so the vertices are (0, ±5)."
            },
            {
                id: "main-math-ell-p08",
                topic: "Equation of an Ellipse",
                difficulty: "Hard",
                question: "Find the equation of an ellipse centred at the origin with horizontal semi-major axis 5 and eccentricity 3/5.",
                options: [
                    "x²/25 + y²/16 = 1",
                    "x²/16 + y²/25 = 1",
                    "x²/25 + y²/9 = 1",
                    "x²/9 + y²/16 = 1"
                ],
                answer: 0,
                explanation: "a = 5 and c = ae = 3. Then b² = a² - c² = 25 - 9 = 16. The equation is x²/25 + y²/16 = 1."
            },
            {
                id: "main-math-ell-p09",
                topic: "Tangent to an Ellipse",
                difficulty: "Hard",
                question: "Find the tangent to x²/9 + y²/4 = 1 at (3, 0).",
                options: ["x = 3", "y = 3", "x = -3", "x + y = 3"],
                answer: 0,
                explanation: "The tangent formula is xx₁/a² + yy₁/b² = 1. Substituting (3, 0) gives x/3 = 1, or x = 3."
            }
        ],
        test: [
            {
                id: "main-math-ell-t01",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the semi-minor axis length of x²/64 + y²/36 = 1.",
                options: ["4", "6", "8", "12"],
                answer: 1,
                explanation: "The smaller denominator is 36, so b = √36 = 6."
            },
            {
                id: "main-math-ell-t02",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of x²/13 + y²/4 = 1.",
                options: [
                    "(±2, 0)",
                    "(±3, 0)",
                    "(0, ±3)",
                    "(±√13, 0)"
                ],
                answer: 1,
                explanation: "c² = 13 - 4 = 9, so c = 3. The foci are (±3, 0)."
            },
            {
                id: "main-math-ell-t03",
                topic: "Eccentricity",
                difficulty: "Medium",
                question: "Find the eccentricity of x²/25 + y²/16 = 1.",
                options: ["3/5", "4/5", "1/5", "5/3"],
                answer: 0,
                explanation: "c² = 25 - 16 = 9, giving c = 3. Thus e = 3/5."
            },
            {
                id: "main-math-ell-t04",
                topic: "Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of x²/36 + y²/9 = 1.",
                options: ["2", "3", "6", "9"],
                answer: 1,
                explanation: "Here a = 6 and b² = 9. Length = 2b²/a = 18/6 = 3."
            },
            {
                id: "main-math-ell-t05",
                topic: "Equation from Foci",
                difficulty: "Hard",
                question: "An ellipse has foci (±3, 0) and semi-major axis 5. Find its equation.",
                options: [
                    "x²/25 + y²/9 = 1",
                    "x²/16 + y²/25 = 1",
                    "x²/25 + y²/16 = 1",
                    "x²/9 + y²/25 = 1"
                ],
                answer: 2,
                explanation: "a = 5 and c = 3, so b² = a² - c² = 16. Hence x²/25 + y²/16 = 1."
            },
            {
                id: "main-math-ell-t06",
                topic: "Tangent to an Ellipse",
                difficulty: "Hard",
                question: "Find the tangent to x²/16 + y²/9 = 1 at (0, 3).",
                options: ["x = 3", "y = -3", "y = 3", "x + y = 3"],
                answer: 2,
                explanation: "Using xx₁/16 + yy₁/9 = 1 at (0, 3) gives y/3 = 1, so y = 3."
            }
        ]
    },

    "Hyperbola": {
        practice: [
            {
                id: "main-math-hyp-p01",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the semi-transverse axis length of x²/16 - y²/9 = 1.",
                options: ["3", "4", "5", "16"],
                answer: 1,
                explanation: "In x²/a² - y²/b² = 1, a² = 16, so a = 4."
            },
            {
                id: "main-math-hyp-p02",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of x²/9 - y²/16 = 1.",
                options: [
                    "(±3, 0)",
                    "(±4, 0)",
                    "(±5, 0)",
                    "(0, ±5)"
                ],
                answer: 2,
                explanation: "For a hyperbola, c² = a² + b² = 9 + 16 = 25. The foci are (±5, 0)."
            },
            {
                id: "main-math-hyp-p03",
                topic: "Eccentricity",
                difficulty: "Foundation",
                question: "Find the eccentricity of x²/9 - y²/16 = 1.",
                options: ["3/5", "4/3", "5/3", "1"],
                answer: 2,
                explanation: "a = 3 and c = 5. Therefore e = c/a = 5/3."
            },
            {
                id: "main-math-hyp-p04",
                topic: "Vertices",
                difficulty: "Medium",
                question: "Find the vertices of x²/25 - y²/4 = 1.",
                options: [
                    "(±2, 0)",
                    "(0, ±5)",
                    "(±5, 0)",
                    "(0, ±2)"
                ],
                answer: 2,
                explanation: "The transverse axis is horizontal and a = 5. The vertices are (±5, 0)."
            },
            {
                id: "main-math-hyp-p05",
                topic: "Asymptotes",
                difficulty: "Medium",
                question: "Find the asymptotes of x²/9 - y²/4 = 1.",
                options: [
                    "y = ±(3/2)x",
                    "y = ±(2/3)x",
                    "y = ±2x",
                    "y = ±3x"
                ],
                answer: 1,
                explanation: "For x²/a² - y²/b² = 1, the asymptotes are y = ±(b/a)x. Here a = 3 and b = 2."
            },
            {
                id: "main-math-hyp-p06",
                topic: "Transverse Axis",
                difficulty: "Medium",
                question: "Find the length of the transverse axis of x²/36 - y²/25 = 1.",
                options: ["5", "6", "10", "12"],
                answer: 3,
                explanation: "The transverse axis length is 2a = 2√36 = 12."
            },
            {
                id: "main-math-hyp-p07",
                topic: "Vertical Hyperbola",
                difficulty: "Medium",
                question: "Find the vertices of y²/16 - x²/9 = 1.",
                options: [
                    "(±4, 0)",
                    "(0, ±4)",
                    "(±3, 0)",
                    "(0, ±3)"
                ],
                answer: 1,
                explanation: "The transverse axis is vertical, with a = 4. Therefore the vertices are (0, ±4)."
            },
            {
                id: "main-math-hyp-p08",
                topic: "Latus Rectum",
                difficulty: "Hard",
                question: "Find the length of the latus rectum of x²/16 - y²/9 = 1.",
                options: ["9/4", "9/2", "8", "18"],
                answer: 1,
                explanation: "The latus rectum length is 2b²/a. Here b² = 9 and a = 4, so the length is 18/4 = 9/2."
            },
            {
                id: "main-math-hyp-p09",
                topic: "Equation from Foci",
                difficulty: "Hard",
                question: "A horizontal hyperbola has foci (±5, 0) and vertices (±3, 0). Find its equation.",
                options: [
                    "x²/9 - y²/16 = 1",
                    "x²/16 - y²/9 = 1",
                    "y²/9 - x²/16 = 1",
                    "x²/25 - y²/9 = 1"
                ],
                answer: 0,
                explanation: "a = 3 and c = 5. Since b² = c² - a² = 25 - 9 = 16, the equation is x²/9 - y²/16 = 1."
            }
        ],
        test: [
            {
                id: "main-math-hyp-t01",
                topic: "Standard Hyperbola",
                difficulty: "Foundation",
                question: "Find the semi-conjugate axis length of x²/25 - y²/49 = 1.",
                options: ["5", "7", "12", "49"],
                answer: 1,
                explanation: "The semi-conjugate axis length is b = √49 = 7."
            },
            {
                id: "main-math-hyp-t02",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of x²/16 - y²/9 = 1.",
                options: [
                    "(±3, 0)",
                    "(±4, 0)",
                    "(±5, 0)",
                    "(0, ±5)"
                ],
                answer: 2,
                explanation: "c² = a² + b² = 16 + 9 = 25, so c = 5."
            },
            {
                id: "main-math-hyp-t03",
                topic: "Eccentricity",
                difficulty: "Medium",
                question: "Find the eccentricity of x²/16 - y²/9 = 1.",
                options: ["3/4", "4/5", "5/4", "5/3"],
                answer: 2,
                explanation: "a = 4 and c = √(16 + 9) = 5. Therefore e = 5/4."
            },
            {
                id: "main-math-hyp-t04",
                topic: "Asymptotes",
                difficulty: "Medium",
                question: "Find the asymptotes of x²/4 - y²/9 = 1.",
                options: [
                    "y = ±(2/3)x",
                    "y = ±(3/2)x",
                    "y = ±3x",
                    "y = ±2x"
                ],
                answer: 1,
                explanation: "The asymptotes are y = ±(b/a)x, with b = 3 and a = 2."
            },
            {
                id: "main-math-hyp-t05",
                topic: "Equation from Eccentricity",
                difficulty: "Hard",
                question: "A horizontal hyperbola has semi-transverse axis 3 and eccentricity 5/3. Find its equation.",
                options: [
                    "x²/9 - y²/16 = 1",
                    "x²/16 - y²/9 = 1",
                    "x²/9 - y²/25 = 1",
                    "y²/9 - x²/16 = 1"
                ],
                answer: 0,
                explanation: "c = ae = 3(5/3) = 5. Thus b² = c² - a² = 25 - 9 = 16."
            },
            {
                id: "main-math-hyp-t06",
                topic: "Tangent to a Hyperbola",
                difficulty: "Hard",
                question: "Find the tangent to x²/9 - y²/4 = 1 at (3, 0).",
                options: ["x = 3", "y = 3", "x = -3", "x + y = 3"],
                answer: 0,
                explanation: "The tangent formula is xx₁/a² - yy₁/b² = 1. At (3, 0), this becomes x/3 = 1, so x = 3."
            }
        ]
    },

    "Vector Algebra": {
        practice: [
            {
                id: "main-math-vec-p01",
                topic: "Magnitude of a Vector",
                difficulty: "Foundation",
                question: "Find the magnitude of vector 3i + 4j.",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "Magnitude = √(3² + 4²) = 5."
            },
            {
                id: "main-math-vec-p02",
                topic: "Vector Addition",
                difficulty: "Foundation",
                question: "If a = 2i + 3j and b = i - j, find a + b.",
                options: [
                    "i + 4j",
                    "3i + 2j",
                    "3i + 4j",
                    "i + 2j"
                ],
                answer: 1,
                explanation: "Add corresponding components: (2 + 1)i + (3 - 1)j = 3i + 2j."
            },
            {
                id: "main-math-vec-p03",
                topic: "Dot Product",
                difficulty: "Foundation",
                question: "Find (2i + 3j) · (4i - j).",
                options: ["5", "8", "11", "13"],
                answer: 0,
                explanation: "Dot product = 2(4) + 3(-1) = 8 - 3 = 5."
            },
            {
                id: "main-math-vec-p04",
                topic: "Unit Vectors",
                difficulty: "Medium",
                question: "Find a unit vector in the direction of 3i + 4j.",
                options: [
                    "3i + 4j",
                    "(3/5)i + (4/5)j",
                    "(4/5)i + (3/5)j",
                    "(1/3)i + (1/4)j"
                ],
                answer: 1,
                explanation: "Divide the vector by its magnitude 5 to obtain (3/5)i + (4/5)j."
            },
            {
                id: "main-math-vec-p05",
                topic: "Angle Between Vectors",
                difficulty: "Medium",
                question: "Find the angle between i and j.",
                options: ["0°", "45°", "90°", "180°"],
                answer: 2,
                explanation: "i · j = 0. Since both are nonzero unit vectors, the angle between them is 90°."
            },
            {
                id: "main-math-vec-p06",
                topic: "Cross Product",
                difficulty: "Medium",
                question: "Find i × j.",
                options: ["i", "j", "k", "-k"],
                answer: 2,
                explanation: "By the right-hand rule for Cartesian unit vectors, i × j = k."
            },
            {
                id: "main-math-vec-p07",
                topic: "Projection of Vectors",
                difficulty: "Medium",
                question: "Find the scalar projection of 3i + 4j onto i.",
                options: ["3", "4", "5", "7"],
                answer: 0,
                explanation: "Scalar projection onto unit vector i is (3i + 4j) · i = 3."
            },
            {
                id: "main-math-vec-p08",
                topic: "Area Using Cross Product",
                difficulty: "Hard",
                question: "Find the area of the parallelogram formed by vectors 2i and 3j.",
                options: ["3", "5", "6", "12"],
                answer: 2,
                explanation: "Area = |a × b| = |(2i) × (3j)| = |6k| = 6."
            },
            {
                id: "main-math-vec-p09",
                topic: "Scalar Triple Product",
                difficulty: "Hard",
                question: "Find the scalar triple product i · (j × k).",
                options: ["-1", "0", "1", "3"],
                answer: 2,
                explanation: "Since j × k = i, we have i · (j × k) = i · i = 1."
            }
        ],
        test: [
            {
                id: "main-math-vec-t01",
                topic: "Vector Magnitude",
                difficulty: "Foundation",
                question: "Find the magnitude of vector i + 2j + 2k.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Magnitude = √(1² + 2² + 2²) = √9 = 3."
            },
            {
                id: "main-math-vec-t02",
                topic: "Dot Product",
                difficulty: "Foundation",
                question: "Find (i + 2j) · (3i + 4j).",
                options: ["7", "8", "10", "11"],
                answer: 3,
                explanation: "Dot product = 1(3) + 2(4) = 11."
            },
            {
                id: "main-math-vec-t03",
                topic: "Perpendicular Vectors",
                difficulty: "Medium",
                question: "For what value of k are vectors i + kj and 2i - j perpendicular?",
                options: ["-2", "0", "1", "2"],
                answer: 3,
                explanation: "Their dot product must be zero: 1(2) + k(-1) = 0, so k = 2."
            },
            {
                id: "main-math-vec-t04",
                topic: "Cross Product",
                difficulty: "Medium",
                question: "Find j × i.",
                options: ["k", "-k", "i", "-i"],
                answer: 1,
                explanation: "Cross products reverse sign when order is reversed. Since i × j = k, j × i = -k."
            },
            {
                id: "main-math-vec-t05",
                topic: "Area of a Triangle",
                difficulty: "Hard",
                question: "Find the area of the triangle formed by vectors 4i and 3j from a common vertex.",
                options: ["6", "7", "12", "24"],
                answer: 0,
                explanation: "Triangle area = (1/2)|a × b| = (1/2)(12) = 6."
            },
            {
                id: "main-math-vec-t06",
                topic: "Scalar Triple Product",
                difficulty: "Hard",
                question: "Find the volume of the parallelepiped formed by vectors 2i, 3j and 4k.",
                options: ["9", "12", "18", "24"],
                answer: 3,
                explanation: "Volume = |a · (b × c)| = |2 × 3 × 4| = 24."
            }
        ]
    },

    "Three-Dimensional Geometry": {
        practice: [
            {
                id: "main-math-3d-p01",
                topic: "Distance Between Points",
                difficulty: "Foundation",
                question: "Find the distance between (0, 0, 0) and (1, 2, 2).",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Distance = √(1² + 2² + 2²) = 3."
            },
            {
                id: "main-math-3d-p02",
                topic: "Midpoint Formula",
                difficulty: "Foundation",
                question: "Find the midpoint of (2, 4, 6) and (4, 6, 8).",
                options: [
                    "(2, 3, 4)",
                    "(3, 5, 7)",
                    "(6, 10, 14)",
                    "(1, 2, 3)"
                ],
                answer: 1,
                explanation: "The midpoint is ((2 + 4)/2, (4 + 6)/2, (6 + 8)/2) = (3, 5, 7)."
            },
            {
                id: "main-math-3d-p03",
                topic: "Direction Ratios",
                difficulty: "Foundation",
                question: "Find direction ratios of a line parallel to vector 2i - 3j + 4k.",
                options: [
                    "(2, 3, 4)",
                    "(2, -3, 4)",
                    "(-2, 3, 4)",
                    "(4, -3, 2)"
                ],
                answer: 1,
                explanation: "The coefficients of i, j and k give direction ratios (2, -3, 4)."
            },
            {
                id: "main-math-3d-p04",
                topic: "Direction Cosines",
                difficulty: "Medium",
                question: "Find the direction cosines of a line having direction ratios (1, 2, 2).",
                options: [
                    "(1/3, 2/3, 2/3)",
                    "(1/2, 1/2, 1/2)",
                    "(1, 2, 2)",
                    "(1/√5, 2/√5, 2/√5)"
                ],
                answer: 0,
                explanation: "The magnitude of the direction-ratio vector is √(1 + 4 + 4) = 3. Divide each component by 3."
            },
            {
                id: "main-math-3d-p05",
                topic: "Equation of a Line",
                difficulty: "Medium",
                question: "Which is a vector equation of the line through (1, 2, 3) parallel to i + j + k?",
                options: [
                    "r = (i + 2j + 3k) + λ(i + j + k)",
                    "r = (i + j + k) + λ(i + 2j + 3k)",
                    "r = λ(i + 2j + 3k)",
                    "r = (i + 2j + 3k) + λ(i - j + k)"
                ],
                answer: 0,
                explanation: "A line through position vector a and parallel to vector b has equation r = a + λb."
            },
            {
                id: "main-math-3d-p06",
                topic: "Angle Between Lines",
                difficulty: "Medium",
                question: "Find the acute angle between lines having direction ratios (1, 0, 0) and (0, 1, 0).",
                options: ["0°", "30°", "60°", "90°"],
                answer: 3,
                explanation: "The dot product of their direction vectors is zero, so the lines are perpendicular."
            },
            {
                id: "main-math-3d-p07",
                topic: "Section Formula",
                difficulty: "Medium",
                question: "Find the point dividing the segment from A(0, 0, 0) to B(6, 9, 12) internally in the ratio AP:PB = 1:2.",
                options: [
                    "(1, 2, 3)",
                    "(2, 3, 4)",
                    "(3, 4, 5)",
                    "(4, 6, 8)"
                ],
                answer: 1,
                explanation: "The point is A + (1/3)(B - A) = (2, 3, 4)."
            },
            {
                id: "main-math-3d-p08",
                topic: "Shortest Distance",
                difficulty: "Hard",
                question: "Find the shortest distance between the parallel lines r = λi and r = 3j + μi.",
                options: ["1", "2", "3", "4"],
                answer: 2,
                explanation: "Both lines are parallel to the x-axis. Their y-coordinates differ by 3, so the shortest distance is 3."
            },
            {
                id: "main-math-3d-p09",
                topic: "Angle Between Lines",
                difficulty: "Hard",
                question: "Find the acute angle between lines having direction ratios (1, 1, 0) and (1, -1, 0).",
                options: ["0°", "45°", "60°", "90°"],
                answer: 3,
                explanation: "Their dot product is 1(1) + 1(-1) + 0 = 0. Hence the angle is 90°."
            }
        ],
        test: [
            {
                id: "main-math-3d-t01",
                topic: "Distance Formula",
                difficulty: "Foundation",
                question: "Find the distance between (1, 2, 3) and (4, 6, 3).",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "Distance = √[(4 - 1)² + (6 - 2)² + (3 - 3)²] = √25 = 5."
            },
            {
                id: "main-math-3d-t02",
                topic: "Midpoint",
                difficulty: "Foundation",
                question: "Find the midpoint of (0, 2, 4) and (2, 4, 6).",
                options: [
                    "(1, 3, 5)",
                    "(2, 3, 4)",
                    "(1, 2, 3)",
                    "(2, 6, 10)"
                ],
                answer: 0,
                explanation: "Average corresponding coordinates to obtain (1, 3, 5)."
            },
            {
                id: "main-math-3d-t03",
                topic: "Direction Cosines",
                difficulty: "Medium",
                question: "Find the direction cosines of a line having direction ratios (3, 4, 0).",
                options: [
                    "(3/4, 4/3, 0)",
                    "(3/5, 4/5, 0)",
                    "(3, 4, 0)",
                    "(1/2, 1/2, 0)"
                ],
                answer: 1,
                explanation: "The direction vector has magnitude √(9 + 16) = 5. Dividing by 5 gives (3/5, 4/5, 0)."
            },
            {
                id: "main-math-3d-t04",
                topic: "Parallel Lines",
                difficulty: "Medium",
                question: "Which direction ratios describe a line parallel to a line with direction ratios (2, -1, 3)?",
                options: [
                    "(2, 1, 3)",
                    "(4, -2, 6)",
                    "(1, -2, 3)",
                    "(-2, -1, 3)"
                ],
                answer: 1,
                explanation: "Parallel lines have proportional direction ratios. (4, -2, 6) is twice (2, -1, 3)."
            },
            {
                id: "main-math-3d-t05",
                topic: "Angle Between Lines",
                difficulty: "Hard",
                question: "Find the acute angle between lines with direction ratios (1, 0, 1) and (1, 0, -1).",
                options: ["0°", "30°", "60°", "90°"],
                answer: 3,
                explanation: "Their dot product is 1 - 1 = 0. Therefore the lines are perpendicular."
            },
            {
                id: "main-math-3d-t06",
                topic: "Shortest Distance Between Skew Lines",
                difficulty: "Hard",
                question: "Find the shortest distance between the lines r = λi and r = 2j + μk.",
                options: ["1", "2", "3", "√5"],
                answer: 1,
                explanation: "The first line is the x-axis, and the second passes through (0, 2, 0) parallel to the z-axis. The common perpendicular joins (0, 0, 0) and (0, 2, 0), giving distance 2."
            }
        ]

    },

    "Probability": {
        practice: [
            {
                id: "main-math-prob-p01",
                topic: "Classical Probability",
                difficulty: "Foundation",
                question: "A fair die is rolled once. What is the probability of getting an even number?",
                options: ["1/6", "1/3", "1/2", "2/3"],
                answer: 2,
                explanation: "The even outcomes are 2, 4 and 6. There are 3 favourable outcomes out of 6, so P = 3/6 = 1/2."
            },
            {
                id: "main-math-prob-p02",
                topic: "Coin Tossing",
                difficulty: "Foundation",
                question: "Two fair coins are tossed. What is the probability of getting exactly one head?",
                options: ["1/4", "1/2", "3/4", "1"],
                answer: 1,
                explanation: "The equally likely outcomes are HH, HT, TH and TT. Exactly one head occurs in HT and TH, giving 2/4 = 1/2."
            },
            {
                id: "main-math-prob-p03",
                topic: "Complementary Events",
                difficulty: "Foundation",
                question: "If P(A) = 0.35, find P(A').",
                options: ["0.35", "0.55", "0.65", "0.75"],
                answer: 2,
                explanation: "The complement rule gives P(A') = 1 - P(A) = 1 - 0.35 = 0.65."
            },
            {
                id: "main-math-prob-p04",
                topic: "Addition Theorem",
                difficulty: "Medium",
                question: "If P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, find P(A ∪ B).",
                options: ["0.5", "0.6", "0.7", "0.9"],
                answer: 2,
                explanation: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0.5 + 0.4 - 0.2 = 0.7."
            },
            {
                id: "main-math-prob-p05",
                topic: "Independent Events",
                difficulty: "Medium",
                question: "Two independent events A and B have probabilities 1/2 and 1/3. Find P(A ∩ B).",
                options: ["1/6", "1/5", "2/3", "5/6"],
                answer: 0,
                explanation: "For independent events, P(A ∩ B) = P(A)P(B) = (1/2)(1/3) = 1/6."
            },
            {
                id: "main-math-prob-p06",
                topic: "Conditional Probability",
                difficulty: "Medium",
                question: "If P(A ∩ B) = 1/4 and P(B) = 1/2, find P(A | B).",
                options: ["1/8", "1/4", "1/2", "3/4"],
                answer: 2,
                explanation: "P(A | B) = P(A ∩ B)/P(B) = (1/4)/(1/2) = 1/2."
            },
            {
                id: "main-math-prob-p07",
                topic: "Playing Cards",
                difficulty: "Medium",
                question: "One card is drawn from a standard 52-card deck. Find the probability of drawing a king or a queen.",
                options: ["1/13", "2/13", "1/4", "4/13"],
                answer: 1,
                explanation: "There are 4 kings and 4 queens, giving 8 favourable cards. Probability = 8/52 = 2/13."
            },
            {
                id: "main-math-prob-p08",
                topic: "Binomial Probability",
                difficulty: "Hard",
                question: "A fair coin is tossed 4 times. Find the probability of exactly 2 heads.",
                options: ["1/4", "3/8", "1/2", "5/8"],
                answer: 1,
                explanation: "There are C(4,2) = 6 ways to obtain exactly 2 heads out of 16 equally likely outcomes. Probability = 6/16 = 3/8."
            },
            {
                id: "main-math-prob-p09",
                topic: "Bayes' Theorem",
                difficulty: "Hard",
                question: "Box A contains 3 red and 2 blue balls. Box B contains 1 red and 4 blue balls. A box is selected at random, and a red ball is drawn. What is the probability that Box A was selected?",
                options: ["1/2", "2/3", "3/4", "4/5"],
                answer: 2,
                explanation: "By Bayes' theorem, P(A | red) = [(1/2)(3/5)] / [(1/2)(3/5) + (1/2)(1/5)] = (3/10)/(4/10) = 3/4."
            }
        ],
        test: [
            {
                id: "main-math-prob-t01",
                topic: "Dice Probability",
                difficulty: "Foundation",
                question: "A fair die is rolled. Find the probability of obtaining a prime number.",
                options: ["1/3", "1/2", "2/3", "5/6"],
                answer: 1,
                explanation: "The prime outcomes are 2, 3 and 5. Therefore probability = 3/6 = 1/2."
            },
            {
                id: "main-math-prob-t02",
                topic: "Complementary Probability",
                difficulty: "Foundation",
                question: "If the probability of an event is 0.8, what is the probability that it does not occur?",
                options: ["0.1", "0.2", "0.4", "0.8"],
                answer: 1,
                explanation: "The probability of the complement is 1 - 0.8 = 0.2."
            },
            {
                id: "main-math-prob-t03",
                topic: "Mutually Exclusive Events",
                difficulty: "Medium",
                question: "If A and B are mutually exclusive, P(A) = 0.3 and P(B) = 0.4, find P(A ∪ B).",
                options: ["0.12", "0.5", "0.7", "1"],
                answer: 2,
                explanation: "Mutually exclusive events have P(A ∩ B) = 0. Thus P(A ∪ B) = 0.3 + 0.4 = 0.7."
            },
            {
                id: "main-math-prob-t04",
                topic: "Independent Events",
                difficulty: "Medium",
                question: "A fair coin and a fair die are tossed independently. Find the probability of getting a head and a 6.",
                options: ["1/6", "1/12", "1/3", "1/2"],
                answer: 1,
                explanation: "The events are independent, so probability = (1/2)(1/6) = 1/12."
            },
            {
                id: "main-math-prob-t05",
                topic: "Binomial Distribution",
                difficulty: "Hard",
                question: "A fair coin is tossed 5 times. Find the probability of exactly 2 heads.",
                options: ["5/16", "3/8", "1/4", "1/2"],
                answer: 0,
                explanation: "P(X = 2) = C(5,2)(1/2)^5 = 10/32 = 5/16."
            },
            {
                id: "main-math-prob-t06",
                topic: "Conditional Probability",
                difficulty: "Hard",
                question: "Two fair dice are rolled. Given that their sum is 8, find the probability that one die shows 3.",
                options: ["1/5", "2/5", "1/2", "3/5"],
                answer: 1,
                explanation: "The ordered outcomes with sum 8 are (2,6), (3,5), (4,4), (5,3) and (6,2). Two of the five contain a 3, giving probability 2/5."
            }
        ]
    },

    "Statistics": {
        practice: [
            {
                id: "main-math-stat-p01",
                topic: "Arithmetic Mean",
                difficulty: "Foundation",
                question: "Find the arithmetic mean of 2, 4, 6, 8 and 10.",
                options: ["5", "6", "7", "8"],
                answer: 1,
                explanation: "Mean = (2 + 4 + 6 + 8 + 10)/5 = 30/5 = 6."
            },
            {
                id: "main-math-stat-p02",
                topic: "Median",
                difficulty: "Foundation",
                question: "Find the median of 3, 7, 1, 9 and 5.",
                options: ["3", "5", "7", "9"],
                answer: 1,
                explanation: "Arrange the observations in ascending order: 1, 3, 5, 7, 9. The middle value is 5."
            },
            {
                id: "main-math-stat-p03",
                topic: "Mode",
                difficulty: "Foundation",
                question: "Find the mode of 2, 3, 3, 4, 4, 4 and 5.",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "The observation 4 occurs most frequently, so the mode is 4."
            },
            {
                id: "main-math-stat-p04",
                topic: "Range",
                difficulty: "Medium",
                question: "Find the range of 12, 18, 7, 25 and 15.",
                options: ["12", "15", "18", "25"],
                answer: 2,
                explanation: "Range = maximum - minimum = 25 - 7 = 18."
            },
            {
                id: "main-math-stat-p05",
                topic: "Population Variance",
                difficulty: "Medium",
                question: "Find the population variance of the observations 1, 2 and 3.",
                options: ["1/3", "2/3", "1", "2"],
                answer: 1,
                explanation: "Mean = 2. Population variance = [(1 - 2)² + (2 - 2)² + (3 - 2)²]/3 = 2/3."
            },
            {
                id: "main-math-stat-p06",
                topic: "Standard Deviation",
                difficulty: "Medium",
                question: "If the population variance of a data set is 25, find its standard deviation.",
                options: ["5", "10", "25", "625"],
                answer: 0,
                explanation: "Standard deviation is the nonnegative square root of variance, so σ = √25 = 5."
            },
            {
                id: "main-math-stat-p07",
                topic: "Weighted Mean",
                difficulty: "Medium",
                question: "The values 2, 4 and 6 have frequencies 1, 2 and 1 respectively. Find their mean.",
                options: ["3", "4", "5", "6"],
                answer: 1,
                explanation: "Mean = Σfx/Σf = [1(2) + 2(4) + 1(6)]/(1 + 2 + 1) = 16/4 = 4."
            },
            {
                id: "main-math-stat-p08",
                topic: "Effect of Transformation",
                difficulty: "Hard",
                question: "The population standard deviation of a data set is 3. Every observation is multiplied by 4 and then increased by 7. Find the new standard deviation.",
                options: ["3", "7", "12", "19"],
                answer: 2,
                explanation: "Adding a constant does not change standard deviation. Multiplying all observations by 4 multiplies it by |4|. Thus the new standard deviation is 12."
            },
            {
                id: "main-math-stat-p09",
                topic: "Combined Mean",
                difficulty: "Hard",
                question: "A group of 10 observations has mean 6 and another group of 15 observations has mean 8. Find the combined mean.",
                options: ["7", "7.2", "7.5", "8"],
                answer: 1,
                explanation: "Combined mean = (10 × 6 + 15 × 8)/(10 + 15) = 180/25 = 7.2."
            }
        ],
        test: [
            {
                id: "main-math-stat-t01",
                topic: "Mean",
                difficulty: "Foundation",
                question: "Find the mean of 5, 10, 15 and 20.",
                options: ["10", "12.5", "15", "17.5"],
                answer: 1,
                explanation: "Mean = (5 + 10 + 15 + 20)/4 = 50/4 = 12.5."
            },
            {
                id: "main-math-stat-t02",
                topic: "Median",
                difficulty: "Foundation",
                question: "Find the median of 2, 4, 6 and 8.",
                options: ["4", "5", "6", "7"],
                answer: 1,
                explanation: "There are four ordered observations. Median = (4 + 6)/2 = 5."
            },
            {
                id: "main-math-stat-t03",
                topic: "Variance",
                difficulty: "Medium",
                question: "Find the population variance of 2, 4 and 6.",
                options: ["4/3", "2", "8/3", "4"],
                answer: 2,
                explanation: "Mean = 4. Population variance = [(2 - 4)² + (4 - 4)² + (6 - 4)²]/3 = 8/3."
            },
            {
                id: "main-math-stat-t04",
                topic: "Mean of a Frequency Distribution",
                difficulty: "Medium",
                question: "The values 1, 3 and 5 have frequencies 2, 1 and 2 respectively. Find the mean.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Mean = [2(1) + 1(3) + 2(5)]/5 = 15/5 = 3."
            },
            {
                id: "main-math-stat-t05",
                topic: "Standard Deviation",
                difficulty: "Hard",
                question: "Find the population standard deviation of 1, 1, 5 and 5.",
                options: ["1", "2", "4", "8"],
                answer: 1,
                explanation: "Mean = 3. Population variance = [4 + 4 + 4 + 4]/4 = 4. Therefore standard deviation = 2."
            },
            {
                id: "main-math-stat-t06",
                topic: "Combined Mean",
                difficulty: "Hard",
                question: "The mean of 8 observations is 12. If one more observation, 21, is added, find the new mean.",
                options: ["12", "13", "14", "15"],
                answer: 1,
                explanation: "Original sum = 8 × 12 = 96. New sum = 96 + 21 = 117. New mean = 117/9 = 13."
            }
        ]
    },

    "Mathematical Reasoning": {
        practice: [
            {
                id: "main-math-mr-p01",
                topic: "Statements",
                difficulty: "Foundation",
                question: "Which of the following is a mathematical statement?",
                options: [
                    "Close the door.",
                    "What is your name?",
                    "2 + 3 = 5.",
                    "Please solve this equation."
                ],
                answer: 2,
                explanation: "A statement is a declarative sentence that has a definite truth value. The sentence 2 + 3 = 5 is true."
            },
            {
                id: "main-math-mr-p02",
                topic: "Negation",
                difficulty: "Foundation",
                question: "What is the negation of the statement 'All squares are rectangles'?",
                options: [
                    "No squares are rectangles.",
                    "At least one square is not a rectangle.",
                    "All rectangles are squares.",
                    "Some rectangles are squares."
                ],
                answer: 1,
                explanation: "The negation of 'All A are B' is 'At least one A is not B'."
            },
            {
                id: "main-math-mr-p03",
                topic: "Logical Connectives",
                difficulty: "Foundation",
                question: "If p is true and q is false, find the truth value of p ∧ q.",
                options: ["True", "False", "Both", "Undefined"],
                answer: 1,
                explanation: "A conjunction p ∧ q is true only when both p and q are true."
            },
            {
                id: "main-math-mr-p04",
                topic: "Disjunction",
                difficulty: "Medium",
                question: "If p is true and q is false, find the truth value of p ∨ q.",
                options: ["True", "False", "Undefined", "Neither"],
                answer: 0,
                explanation: "An inclusive disjunction p ∨ q is true when at least one of p or q is true."
            },
            {
                id: "main-math-mr-p05",
                topic: "Implication",
                difficulty: "Medium",
                question: "When is the implication p → q false?",
                options: [
                    "p is true and q is false",
                    "p is false and q is true",
                    "Both p and q are true",
                    "Both p and q are false"
                ],
                answer: 0,
                explanation: "A material implication is false only when its antecedent p is true and its consequent q is false."
            },
            {
                id: "main-math-mr-p06",
                topic: "Converse",
                difficulty: "Medium",
                question: "Find the converse of 'If a number is divisible by 4, then it is even'.",
                options: [
                    "If a number is even, then it is divisible by 4.",
                    "If a number is not even, then it is not divisible by 4.",
                    "If a number is not divisible by 4, then it is not even.",
                    "Every number is even."
                ],
                answer: 0,
                explanation: "The converse of p → q is q → p. The converse need not have the same truth value as the original statement."
            },
            {
                id: "main-math-mr-p07",
                topic: "Contrapositive",
                difficulty: "Medium",
                question: "Find the contrapositive of 'If n is divisible by 6, then n is divisible by 3'.",
                options: [
                    "If n is divisible by 3, then n is divisible by 6.",
                    "If n is not divisible by 6, then n is not divisible by 3.",
                    "If n is not divisible by 3, then n is not divisible by 6.",
                    "If n is divisible by 3, then n is not divisible by 6."
                ],
                answer: 2,
                explanation: "The contrapositive of p → q is ¬q → ¬p. It is logically equivalent to the original implication."
            },
            {
                id: "main-math-mr-p08",
                topic: "Tautologies",
                difficulty: "Hard",
                question: "Which proposition is always true?",
                options: ["p ∧ ¬p", "p ∨ ¬p", "p ∧ q", "p → ¬p"],
                answer: 1,
                explanation: "The law of excluded middle states that p ∨ ¬p is true for every truth value of p."
            },
            {
                id: "main-math-mr-p09",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Which proposition is logically equivalent to ¬(p ∧ q)?",
                options: [
                    "¬p ∧ ¬q",
                    "p ∨ q",
                    "¬p ∨ ¬q",
                    "p ∧ ¬q"
                ],
                answer: 2,
                explanation: "By De Morgan's law, ¬(p ∧ q) is equivalent to ¬p ∨ ¬q."
            }
        ],
        test: [
            {
                id: "main-math-mr-t01",
                topic: "Truth Values",
                difficulty: "Foundation",
                question: "Find the truth value of the statement '7 is an even number'.",
                options: ["True", "False", "Undefined", "Both"],
                answer: 1,
                explanation: "7 is odd, so the declarative statement is false."
            },
            {
                id: "main-math-mr-t02",
                topic: "Negation",
                difficulty: "Foundation",
                question: "What is the negation of 'There exists a real number x such that x² = -1'?",
                options: [
                    "Every real number x satisfies x² = -1.",
                    "There exists a real number x such that x² ≠ -1.",
                    "For every real number x, x² ≠ -1.",
                    "There are no real numbers."
                ],
                answer: 2,
                explanation: "The negation of 'There exists x such that P(x)' is 'For every x, not P(x)'."
            },
            {
                id: "main-math-mr-t03",
                topic: "Logical Connectives",
                difficulty: "Medium",
                question: "If p is false and q is false, find the truth value of p ∨ q.",
                options: ["True", "False", "Both", "Undefined"],
                answer: 1,
                explanation: "An inclusive OR is false only when both component propositions are false."
            },
            {
                id: "main-math-mr-t04",
                topic: "Implication",
                difficulty: "Medium",
                question: "If p is false and q is true, find the truth value of p → q.",
                options: ["True", "False", "Undefined", "Cannot be determined"],
                answer: 0,
                explanation: "A material implication is true whenever its antecedent is false."
            },
            {
                id: "main-math-mr-t05",
                topic: "De Morgan's Laws",
                difficulty: "Hard",
                question: "Which proposition is equivalent to ¬(p ∨ q)?",
                options: [
                    "¬p ∨ ¬q",
                    "¬p ∧ ¬q",
                    "p ∧ q",
                    "p ∨ ¬q"
                ],
                answer: 1,
                explanation: "De Morgan's law gives ¬(p ∨ q) ≡ ¬p ∧ ¬q."
            },
            {
                id: "main-math-mr-t06",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Which proposition is logically equivalent to p → q?",
                options: [
                    "p ∧ q",
                    "p ∨ q",
                    "¬p ∨ q",
                    "p ∧ ¬q"
                ],
                answer: 2,
                explanation: "The material implication p → q is equivalent to ¬p ∨ q."
            }
        ]
    },

    "Mathematical Induction": {
        practice: [
            {
                id: "main-math-mi-p01",
                topic: "Principle of Induction",
                difficulty: "Foundation",
                question: "Which two steps are essential for proving a statement P(n) for all positive integers by mathematical induction?",
                options: [
                    "Check P(1) and P(2) only",
                    "Prove a base case and prove P(k) implies P(k + 1)",
                    "Check the first ten cases",
                    "Assume the statement is true for every n"
                ],
                answer: 1,
                explanation: "Mathematical induction requires a valid base case and an inductive step showing P(k) → P(k + 1)."
            },
            {
                id: "main-math-mi-p02",
                topic: "Sum of Natural Numbers",
                difficulty: "Foundation",
                question: "Find 1 + 2 + 3 + ... + n.",
                options: [
                    "n²",
                    "n(n + 1)/2",
                    "n(n - 1)/2",
                    "2n + 1"
                ],
                answer: 1,
                explanation: "The sum of the first n positive integers is n(n + 1)/2."
            },
            {
                id: "main-math-mi-p03",
                topic: "Base Case",
                difficulty: "Foundation",
                question: "For P(n): 1 + 2 + ... + n = n(n + 1)/2, what does the base case n = 1 verify?",
                options: ["1 = 0", "1 = 1", "1 = 2", "2 = 1"],
                answer: 1,
                explanation: "At n = 1, the left side is 1 and the right side is 1(2)/2 = 1."
            },
            {
                id: "main-math-mi-p04",
                topic: "Sum of Squares",
                difficulty: "Medium",
                question: "Which formula gives 1² + 2² + ... + n²?",
                options: [
                    "n(n + 1)/2",
                    "n(n + 1)(2n + 1)/6",
                    "n²(n + 1)²/2",
                    "n(n - 1)(2n - 1)/6"
                ],
                answer: 1,
                explanation: "The standard sum-of-squares identity is n(n + 1)(2n + 1)/6."
            },
            {
                id: "main-math-mi-p05",
                topic: "Inductive Hypothesis",
                difficulty: "Medium",
                question: "In an induction proof, what is assumed in the inductive hypothesis?",
                options: [
                    "P(k) is true for an arbitrary integer k in the induction range",
                    "P(k + 1) is false",
                    "P(n) is false for all n",
                    "Only P(1) is true"
                ],
                answer: 0,
                explanation: "The inductive hypothesis assumes P(k) for an arbitrary permitted k, then uses it to establish P(k + 1)."
            },
            {
                id: "main-math-mi-p06",
                topic: "Sum of Odd Numbers",
                difficulty: "Medium",
                question: "Find 1 + 3 + 5 + ... + (2n - 1).",
                options: ["n", "2n", "n²", "n(n + 1)"],
                answer: 2,
                explanation: "The sum of the first n positive odd integers is n²."
            },
            {
                id: "main-math-mi-p07",
                topic: "Geometric Series",
                difficulty: "Medium",
                question: "Find 1 + 2 + 4 + ... + 2^(n - 1) for positive integer n.",
                options: [
                    "2^n - 1",
                    "2^(n + 1) - 1",
                    "n²",
                    "2n - 1"
                ],
                answer: 0,
                explanation: "This is a geometric series with first term 1 and ratio 2. Its sum is (2^n - 1)/(2 - 1) = 2^n - 1."
            },
            {
                id: "main-math-mi-p08",
                topic: "Divisibility by Induction",
                difficulty: "Hard",
                question: "Which expression is divisible by 3 for every positive integer n?",
                options: [
                    "2^n + 1",
                    "4^n - 1",
                    "2^n - 1",
                    "n + 1"
                ],
                answer: 1,
                explanation: "Since 4 ≡ 1 (mod 3), we have 4^n - 1 ≡ 0 (mod 3) for every positive integer n."
            },
            {
                id: "main-math-mi-p09",
                topic: "Inductive Step",
                difficulty: "Hard",
                question: "Assume 1³ + 2³ + ... + k³ = [k(k + 1)/2]². What is the sum through (k + 1)³?",
                options: [
                    "[(k + 1)(k + 2)/2]²",
                    "[k(k + 2)/2]²",
                    "(k + 1)³",
                    "[k(k + 1)/2]²"
                ],
                answer: 0,
                explanation: "Add (k + 1)³ to the inductive hypothesis. Factoring gives (k + 1)²(k + 2)²/4 = [(k + 1)(k + 2)/2]²."
            }
        ],
        test: [
            {
                id: "main-math-mi-t01",
                topic: "Base Case",
                difficulty: "Foundation",
                question: "For P(n): 1 + 3 + ... + (2n - 1) = n², what is the result when n = 1?",
                options: ["0 = 1", "1 = 1", "1 = 2", "2 = 2"],
                answer: 1,
                explanation: "For n = 1, the left side is 1 and the right side is 1² = 1."
            },
            {
                id: "main-math-mi-t02",
                topic: "Sum of Natural Numbers",
                difficulty: "Foundation",
                question: "Using the sum formula, find 1 + 2 + ... + 20.",
                options: ["190", "200", "210", "220"],
                answer: 2,
                explanation: "Sum = n(n + 1)/2 = 20(21)/2 = 210."
            },
            {
                id: "main-math-mi-t03",
                topic: "Sum of Squares",
                difficulty: "Medium",
                question: "Find 1² + 2² + 3² + 4².",
                options: ["20", "25", "30", "36"],
                answer: 2,
                explanation: "The sum is 1 + 4 + 9 + 16 = 30."
            },
            {
                id: "main-math-mi-t04",
                topic: "Induction Hypothesis",
                difficulty: "Medium",
                question: "When proving P(n) for all n ≥ 1, what must be established after assuming P(k)?",
                options: [
                    "P(k - 1)",
                    "P(k + 1)",
                    "P(1) is false",
                    "P(k) is false"
                ],
                answer: 1,
                explanation: "The inductive step must establish P(k + 1) using the assumption P(k)."
            },
            {
                id: "main-math-mi-t05",
                topic: "Sum of Cubes",
                difficulty: "Hard",
                question: "Find 1³ + 2³ + 3³ + 4³.",
                options: ["64", "80", "100", "120"],
                answer: 2,
                explanation: "The sum of the first n cubes is [n(n + 1)/2]². For n = 4, this gives 10² = 100."
            },
            {
                id: "main-math-mi-t06",
                topic: "Divisibility",
                difficulty: "Hard",
                question: "Which expression is divisible by 5 for every positive integer n?",
                options: [
                    "6^n - 1",
                    "2^n - 1",
                    "3^n + 1",
                    "n² + 1"
                ],
                answer: 0,
                explanation: "Since 6 ≡ 1 (mod 5), it follows that 6^n - 1 ≡ 0 (mod 5) for all positive integers n."
            }
        ]

    },

    "Linear Programming": {
        practice: [
            {
                id: "main-math-lp-p01",
                topic: "Objective Function",
                difficulty: "Foundation",
                question: "In a linear programming problem, which expression is a linear objective function?",
                options: ["Z = x² + y", "Z = 3x + 2y", "Z = xy", "Z = 1/x + y"],
                answer: 1,
                explanation: "A linear objective function has variables only to the first power and no products of variables. Z = 3x + 2y is linear."
            },
            {
                id: "main-math-lp-p02",
                topic: "Feasible Solutions",
                difficulty: "Foundation",
                question: "Which point satisfies x + y ≤ 5, x ≥ 0 and y ≥ 0?",
                options: ["(4, 3)", "(-1, 2)", "(2, 2)", "(6, 0)"],
                answer: 2,
                explanation: "At (2, 2), x + y = 4 ≤ 5 and both coordinates are nonnegative."
            },
            {
                id: "main-math-lp-p03",
                topic: "Corner Point Method",
                difficulty: "Foundation",
                question: "For a bounded, nonempty feasible polygon in a linear programming problem, where is an optimum attained?",
                options: ["At a corner point", "Only at the origin", "Always at the midpoint", "Only outside the region"],
                answer: 0,
                explanation: "A linear objective function attains its maximum and minimum at one or more corner points of a bounded feasible polygon."
            },
            {
                id: "main-math-lp-p04",
                topic: "Maximization",
                difficulty: "Medium",
                question: "Maximize Z = 2x + 3y subject to x ≥ 0, y ≥ 0 and x + y ≤ 4.",
                options: ["8", "10", "12", "16"],
                answer: 2,
                explanation: "The vertices are (0,0), (4,0) and (0,4). The corresponding values of Z are 0, 8 and 12."
            },
            {
                id: "main-math-lp-p05",
                topic: "Minimization",
                difficulty: "Medium",
                question: "Minimize Z = 3x + 2y subject to x ≥ 1 and y ≥ 2.",
                options: ["5", "6", "7", "9"],
                answer: 2,
                explanation: "Both coefficients are positive, so the minimum occurs at x = 1, y = 2. Z = 3 + 4 = 7."
            },
            {
                id: "main-math-lp-p06",
                topic: "Boundary Lines",
                difficulty: "Medium",
                question: "Find the x-intercept of the boundary line 2x + 3y = 12.",
                options: ["3", "4", "6", "12"],
                answer: 2,
                explanation: "Set y = 0 to obtain 2x = 12, so x = 6."
            },
            {
                id: "main-math-lp-p07",
                topic: "Feasible Region",
                difficulty: "Medium",
                question: "Which point lies in the region x ≥ 0, y ≥ 0, x ≤ 3 and y ≤ 2?",
                options: ["(4, 1)", "(2, 3)", "(2, 1)", "(-1, 1)"],
                answer: 2,
                explanation: "The point (2,1) satisfies all four inequalities."
            },
            {
                id: "main-math-lp-p08",
                topic: "Corner Point Optimization",
                difficulty: "Hard",
                question: "Maximize Z = 5x + 4y subject to x ≥ 0, y ≥ 0, x + y ≤ 6 and x ≤ 4.",
                options: ["24", "26", "28", "30"],
                answer: 2,
                explanation: "The vertices are (0,0), (4,0), (4,2) and (0,6). Their Z values are 0, 20, 28 and 24. Maximum = 28."
            },
            {
                id: "main-math-lp-p09",
                topic: "Multiple Optimal Solutions",
                difficulty: "Hard",
                question: "Maximize Z = 2x + 2y subject to x ≥ 0, y ≥ 0 and x + y ≤ 5. How many optimal solutions exist?",
                options: ["None", "Exactly one", "Exactly two", "Infinitely many"],
                answer: 3,
                explanation: "Every point on the line segment x + y = 5 in the first quadrant gives Z = 10, so there are infinitely many optimal solutions."
            }
        ],
        test: [
            {
                id: "main-math-lp-t01",
                topic: "Linear Constraints",
                difficulty: "Foundation",
                question: "Which inequality is linear in x and y?",
                options: ["x² + y ≤ 4", "xy ≤ 5", "2x + y ≤ 7", "x/y ≤ 2"],
                answer: 2,
                explanation: "2x + y ≤ 7 is a linear inequality in two variables."
            },
            {
                id: "main-math-lp-t02",
                topic: "Feasible Points",
                difficulty: "Foundation",
                question: "Which point satisfies x + 2y ≤ 6, x ≥ 0 and y ≥ 0?",
                options: ["(3, 2)", "(2, 2)", "(0, 4)", "(-1, 1)"],
                answer: 1,
                explanation: "For (2,2), x + 2y = 6 and both coordinates are nonnegative."
            },
            {
                id: "main-math-lp-t03",
                topic: "Maximization",
                difficulty: "Medium",
                question: "Maximize Z = x + 4y subject to x ≥ 0, y ≥ 0 and x + y ≤ 3.",
                options: ["3", "4", "9", "12"],
                answer: 3,
                explanation: "At vertices (0,0), (3,0) and (0,3), Z equals 0, 3 and 12."
            },
            {
                id: "main-math-lp-t04",
                topic: "Minimum Value",
                difficulty: "Medium",
                question: "Minimize Z = 2x + 5y subject to x ≥ 2 and y ≥ 1.",
                options: ["7", "9", "11", "14"],
                answer: 1,
                explanation: "The minimum occurs at (2,1), giving Z = 4 + 5 = 9."
            },
            {
                id: "main-math-lp-t05",
                topic: "Corner Points",
                difficulty: "Hard",
                question: "Maximize Z = 3x + 5y subject to x ≥ 0, y ≥ 0, x + y ≤ 5 and y ≤ 3.",
                options: ["15", "19", "21", "25"],
                answer: 2,
                explanation: "The vertices are (0,0), (5,0), (2,3) and (0,3). Z values are 0, 15, 21 and 15."
            },
            {
                id: "main-math-lp-t06",
                topic: "Optimal Solutions",
                difficulty: "Hard",
                question: "Maximize Z = x + y subject to x ≥ 0, y ≥ 0 and x + y ≤ 8. What is the maximum?",
                options: ["4", "8", "16", "No finite maximum"],
                answer: 1,
                explanation: "Z = x + y ≤ 8. Every feasible point on x + y = 8 attains the maximum 8."
            }
        ]
    },

    "Heights and Distances": {
        practice: [
            {
                id: "main-math-hd-p01",
                topic: "Angle of Elevation",
                difficulty: "Foundation",
                question: "A pole casts a shadow of length 10 m when the angle of elevation of the sun is 45°. Find its height.",
                options: ["5 m", "10 m", "10√2 m", "20 m"],
                answer: 1,
                explanation: "tan45° = height/10 = 1. Hence height = 10 m."
            },
            {
                id: "main-math-hd-p02",
                topic: "Right Triangle Trigonometry",
                difficulty: "Foundation",
                question: "A ladder 10 m long makes an angle of 30° with the ground. How high does it reach?",
                options: ["5 m", "5√3 m", "10 m", "20 m"],
                answer: 0,
                explanation: "Height = 10sin30° = 10(1/2) = 5 m."
            },
            {
                id: "main-math-hd-p03",
                topic: "Angle of Elevation",
                difficulty: "Foundation",
                question: "A tower is 20 m high. If its angle of elevation from a point on level ground is 45°, find the horizontal distance.",
                options: ["10 m", "20 m", "20√2 m", "40 m"],
                answer: 1,
                explanation: "tan45° = 20/d = 1, so d = 20 m."
            },
            {
                id: "main-math-hd-p04",
                topic: "Using Tangent",
                difficulty: "Medium",
                question: "From a point 30 m from a tower, its angle of elevation is 30°. Find the height.",
                options: ["10√3 m", "15 m", "30√3 m", "60 m"],
                answer: 0,
                explanation: "Height = 30tan30° = 30/√3 = 10√3 m."
            },
            {
                id: "main-math-hd-p05",
                topic: "Angle of Depression",
                difficulty: "Medium",
                question: "From the top of a 50 m building, the angle of depression of a car is 45°. Find the horizontal distance to the car.",
                options: ["25 m", "50 m", "50√2 m", "100 m"],
                answer: 1,
                explanation: "The angle of depression equals the angle of elevation. Thus tan45° = 50/d, giving d = 50 m."
            },
            {
                id: "main-math-hd-p06",
                topic: "Trigonometric Ratios",
                difficulty: "Medium",
                question: "A 12 m ladder makes a 60° angle with the ground. Find its vertical reach.",
                options: ["6 m", "6√3 m", "12 m", "12√3 m"],
                answer: 1,
                explanation: "Vertical reach = 12sin60° = 12(√3/2) = 6√3 m."
            },
            {
                id: "main-math-hd-p07",
                topic: "Observation from a Distance",
                difficulty: "Medium",
                question: "The angle of elevation of a tower is 60° from a point 10 m away. Find its height.",
                options: ["10/√3 m", "10 m", "10√3 m", "20 m"],
                answer: 2,
                explanation: "Height = 10tan60° = 10√3 m."
            },
            {
                id: "main-math-hd-p08",
                topic: "Two Observation Points",
                difficulty: "Hard",
                question: "The angles of elevation of a tower from two points on the same side, 20 m apart, are 60° and 30°. Find the tower's height.",
                options: ["10 m", "10√3 m", "20 m", "20√3 m"],
                answer: 1,
                explanation: "Let x be the distance from the nearer point and h the height. Then h = √3x and h = (x + 20)/√3. Thus 3x = x + 20, x = 10 and h = 10√3 m."
            },
            {
                id: "main-math-hd-p09",
                topic: "Changing Angle of Elevation",
                difficulty: "Hard",
                question: "A person walks 10 m toward a tower on level ground. The angle of elevation changes from 30° to 60°. Find the tower's height.",
                options: ["5 m", "5√3 m", "10 m", "10√3 m"],
                answer: 1,
                explanation: "Let the new distance be x. Then h = √3x and h = (x + 10)/√3. Solving gives x = 5 and h = 5√3 m."
            }
        ],
        test: [
            {
                id: "main-math-hd-t01",
                topic: "Angle of Elevation",
                difficulty: "Foundation",
                question: "A 15 m pole has an angle of elevation of 45° from a point on level ground. Find the distance to its base.",
                options: ["10 m", "15 m", "15√2 m", "30 m"],
                answer: 1,
                explanation: "tan45° = 15/d, so d = 15 m."
            },
            {
                id: "main-math-hd-t02",
                topic: "Ladder Problems",
                difficulty: "Foundation",
                question: "A ladder 8 m long makes a 30° angle with the ground. Find its vertical reach.",
                options: ["2 m", "4 m", "4√3 m", "8 m"],
                answer: 1,
                explanation: "Vertical reach = 8sin30° = 4 m."
            },
            {
                id: "main-math-hd-t03",
                topic: "Height of a Tower",
                difficulty: "Medium",
                question: "The angle of elevation of a tower from a point 20 m away is 60°. Find its height.",
                options: ["20/√3 m", "20 m", "20√3 m", "40 m"],
                answer: 2,
                explanation: "Height = 20tan60° = 20√3 m."
            },
            {
                id: "main-math-hd-t04",
                topic: "Angle of Depression",
                difficulty: "Medium",
                question: "A person on a 30 m cliff observes a boat at an angle of depression of 30°. Find the boat's horizontal distance from the cliff.",
                options: ["10√3 m", "30 m", "30√3 m", "60 m"],
                answer: 2,
                explanation: "tan30° = 30/d. Hence d = 30√3 m."
            },
            {
                id: "main-math-hd-t05",
                topic: "Two Angles of Elevation",
                difficulty: "Hard",
                question: "Two observation points on the same side of a tower are 30 m apart. Their angles of elevation are 45° and 30°, respectively, with the nearer point having the larger angle. Find the height.",
                options: [
                    "15(√3 - 1) m",
                    "15(√3 + 1) m",
                    "30√3 m",
                    "45 m"
                ],
                answer: 1,
                explanation: "Let h be the height. The nearer distance is h and the farther distance is h√3. Thus h(√3 - 1) = 30, giving h = 15(√3 + 1) m."
            },
            {
                id: "main-math-hd-t06",
                topic: "Changing Observation Point",
                difficulty: "Hard",
                question: "A person moves 12 m toward a tower. The angle of elevation changes from 30° to 60°. Find the tower's height.",
                options: ["4√3 m", "6√3 m", "12 m", "12√3 m"],
                answer: 1,
                explanation: "If x is the nearer distance, √3x = (x + 12)/√3. Thus 3x = x + 12, x = 6 and height = 6√3 m."
            }
        ]
    },

    "Properties of Triangles": {
        practice: [
            {
                id: "main-math-tri-p01",
                topic: "Sine Rule",
                difficulty: "Foundation",
                question: "In triangle ABC, a/sin A equals which expression?",
                options: ["b/sin B", "b sin B", "sin B/b", "a cos A"],
                answer: 0,
                explanation: "By the sine rule, a/sin A = b/sin B = c/sin C."
            },
            {
                id: "main-math-tri-p02",
                topic: "Cosine Rule",
                difficulty: "Foundation",
                question: "Which is the cosine rule for side a opposite angle A?",
                options: [
                    "a² = b² + c² + 2bc cos A",
                    "a² = b² + c² - 2bc cos A",
                    "a = b + c - 2bc cos A",
                    "a² = b² - c²"
                ],
                answer: 1,
                explanation: "The cosine rule states a² = b² + c² - 2bc cos A."
            },
            {
                id: "main-math-tri-p03",
                topic: "Area of a Triangle",
                difficulty: "Foundation",
                question: "Two sides of a triangle are 6 and 8, with included angle 30°. Find its area.",
                options: ["12", "24", "36", "48"],
                answer: 0,
                explanation: "Area = (1/2)bc sin A = (1/2)(6)(8)(1/2) = 12."
            },
            {
                id: "main-math-tri-p04",
                topic: "Cosine Rule",
                difficulty: "Medium",
                question: "Two sides of a triangle are 5 and 7 with included angle 60°. Find the third side.",
                options: ["√29", "√39", "√49", "√59"],
                answer: 1,
                explanation: "Third side squared = 25 + 49 - 2(5)(7)cos60° = 74 - 35 = 39."
            },
            {
                id: "main-math-tri-p05",
                topic: "Equilateral Triangle",
                difficulty: "Medium",
                question: "Find the area of an equilateral triangle of side 4.",
                options: ["2√3", "4√3", "8√3", "16√3"],
                answer: 1,
                explanation: "Area = (√3/4)a² = (√3/4)(16) = 4√3."
            },
            {
                id: "main-math-tri-p06",
                topic: "Inradius",
                difficulty: "Medium",
                question: "A triangle has area 24 and semiperimeter 12. Find its inradius.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Area Δ = rs, where r is the inradius and s the semiperimeter. Thus r = 24/12 = 2."
            },
            {
                id: "main-math-tri-p07",
                topic: "Circumradius",
                difficulty: "Medium",
                question: "A triangle has side a = 10 opposite angle A = 30°. Find its circumradius.",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation: "By the extended sine rule, a/sin A = 2R. Therefore R = 10/(2sin30°) = 10."
            },
            {
                id: "main-math-tri-p08",
                topic: "Heron's Formula",
                difficulty: "Hard",
                question: "Find the area of a triangle with sides 13, 14 and 15.",
                options: ["72", "78", "84", "90"],
                answer: 2,
                explanation: "The semiperimeter is 21. Heron's formula gives area = √[21(8)(7)(6)] = 84."
            },
            {
                id: "main-math-tri-p09",
                topic: "Angle from Side Lengths",
                difficulty: "Hard",
                question: "In a triangle with sides 3, 4 and 5, find the angle opposite the side of length 5.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 3,
                explanation: "Since 3² + 4² = 5², the angle opposite side 5 is 90°."
            }
        ],
        test: [
            {
                id: "main-math-tri-t01",
                topic: "Sine Rule",
                difficulty: "Foundation",
                question: "If a = 6, A = 30° and B = 90°, find side b.",
                options: ["3", "6", "12", "18"],
                answer: 2,
                explanation: "By the sine rule, b = a sin B/sin A = 6(1)/(1/2) = 12."
            },
            {
                id: "main-math-tri-t02",
                topic: "Area Formula",
                difficulty: "Foundation",
                question: "Find the area of a triangle with sides 5 and 8 enclosing a 90° angle.",
                options: ["10", "20", "30", "40"],
                answer: 1,
                explanation: "Area = (1/2)(5)(8)sin90° = 20."
            },
            {
                id: "main-math-tri-t03",
                topic: "Cosine Rule",
                difficulty: "Medium",
                question: "Two sides are 6 and 6 with included angle 120°. Find the third side.",
                options: ["6", "6√2", "6√3", "12"],
                answer: 2,
                explanation: "Third side squared = 36 + 36 - 72cos120° = 108, so the third side is 6√3."
            },
            {
                id: "main-math-tri-t04",
                topic: "Inradius",
                difficulty: "Medium",
                question: "A triangle has area 30 and semiperimeter 15. Find its inradius.",
                options: ["1", "2", "3", "5"],
                answer: 1,
                explanation: "Using Δ = rs, r = 30/15 = 2."
            },
            {
                id: "main-math-tri-t05",
                topic: "Heron's Formula",
                difficulty: "Hard",
                question: "Find the area of a triangle with sides 5, 12 and 13.",
                options: ["24", "30", "36", "60"],
                answer: 1,
                explanation: "This is a right triangle with perpendicular sides 5 and 12. Area = (1/2)(5)(12) = 30."
            },
            {
                id: "main-math-tri-t06",
                topic: "Circumradius",
                difficulty: "Hard",
                question: "A triangle has a side of length 8 opposite a 30° angle. Find its circumradius.",
                options: ["4", "6", "8", "16"],
                answer: 2,
                explanation: "R = a/(2sin A) = 8/[2(1/2)] = 8."
            }
        ]
    },

    "Mathematical Logic": {
        practice: [
            {
                id: "main-math-ml-p01",
                topic: "Propositions",
                difficulty: "Foundation",
                question: "Which sentence is a proposition?",
                options: ["Open the window.", "Is 5 prime?", "5 is prime.", "Find x."],
                answer: 2,
                explanation: "A proposition is a declarative sentence with a definite truth value. '5 is prime' is true."
            },
            {
                id: "main-math-ml-p02",
                topic: "Negation",
                difficulty: "Foundation",
                question: "If p is true, what is the truth value of ¬p?",
                options: ["True", "False", "Both", "Undefined"],
                answer: 1,
                explanation: "Negation reverses the truth value of a proposition."
            },
            {
                id: "main-math-ml-p03",
                topic: "Conjunction",
                difficulty: "Foundation",
                question: "If p and q are both true, what is the truth value of p ∧ q?",
                options: ["True", "False", "Undefined", "Neither"],
                answer: 0,
                explanation: "A conjunction is true exactly when both propositions are true."
            },
            {
                id: "main-math-ml-p04",
                topic: "Implication",
                difficulty: "Medium",
                question: "If p is true and q is false, what is the truth value of p → q?",
                options: ["True", "False", "Undefined", "Cannot be determined"],
                answer: 1,
                explanation: "An implication is false precisely when its antecedent is true and consequent is false."
            },
            {
                id: "main-math-ml-p05",
                topic: "Biconditional",
                difficulty: "Medium",
                question: "When is p ↔ q true?",
                options: [
                    "Only when p is true",
                    "Only when q is false",
                    "When p and q have the same truth value",
                    "When p and q have different truth values"
                ],
                answer: 2,
                explanation: "A biconditional is true when both propositions are true or both are false."
            },
            {
                id: "main-math-ml-p06",
                topic: "De Morgan's Law",
                difficulty: "Medium",
                question: "Which expression is equivalent to ¬(p ∧ q)?",
                options: ["¬p ∧ ¬q", "¬p ∨ ¬q", "p ∨ q", "p ∧ ¬q"],
                answer: 1,
                explanation: "De Morgan's law gives ¬(p ∧ q) ≡ ¬p ∨ ¬q."
            },
            {
                id: "main-math-ml-p07",
                topic: "Tautology",
                difficulty: "Medium",
                question: "Which proposition is a tautology?",
                options: ["p ∧ ¬p", "p ∨ ¬p", "p ∧ q", "¬p ∧ q"],
                answer: 1,
                explanation: "p ∨ ¬p is always true by the law of excluded middle."
            },
            {
                id: "main-math-ml-p08",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Which expression is equivalent to p → q?",
                options: ["p ∧ q", "p ∨ q", "¬p ∨ q", "¬p ∧ q"],
                answer: 2,
                explanation: "Material implication satisfies p → q ≡ ¬p ∨ q."
            },
            {
                id: "main-math-ml-p09",
                topic: "Quantifiers",
                difficulty: "Hard",
                question: "What is the negation of 'For every real x, x² ≥ 0'?",
                options: [
                    "For every real x, x² < 0",
                    "There exists a real x such that x² < 0",
                    "There exists a real x such that x² ≥ 0",
                    "For every real x, x² = 0"
                ],
                answer: 1,
                explanation: "The negation of ∀x P(x) is ∃x ¬P(x). Thus at least one real x must satisfy x² < 0."
            }
        ],
        test: [
            {
                id: "main-math-ml-t01",
                topic: "Truth Values",
                difficulty: "Foundation",
                question: "What is the truth value of '9 is a prime number'?",
                options: ["True", "False", "Undefined", "Both"],
                answer: 1,
                explanation: "9 = 3 × 3, so it is not prime."
            },
            {
                id: "main-math-ml-t02",
                topic: "Disjunction",
                difficulty: "Foundation",
                question: "If p is false and q is true, what is p ∨ q?",
                options: ["True", "False", "Undefined", "Neither"],
                answer: 0,
                explanation: "An inclusive disjunction is true when at least one proposition is true."
            },
            {
                id: "main-math-ml-t03",
                topic: "Contradiction",
                difficulty: "Medium",
                question: "Which proposition is always false?",
                options: ["p ∨ ¬p", "p ∧ ¬p", "p → p", "p ↔ p"],
                answer: 1,
                explanation: "p and ¬p cannot both be true, so p ∧ ¬p is a contradiction."
            },
            {
                id: "main-math-ml-t04",
                topic: "Contrapositive",
                difficulty: "Medium",
                question: "What is the contrapositive of p → q?",
                options: ["q → p", "¬p → ¬q", "¬q → ¬p", "p → ¬q"],
                answer: 2,
                explanation: "The contrapositive reverses and negates both propositions: ¬q → ¬p."
            },
            {
                id: "main-math-ml-t05",
                topic: "De Morgan's Law",
                difficulty: "Hard",
                question: "Simplify ¬(p ∨ ¬q).",
                options: ["¬p ∧ q", "¬p ∨ q", "p ∧ ¬q", "p ∨ q"],
                answer: 0,
                explanation: "By De Morgan's law, ¬(p ∨ ¬q) = ¬p ∧ ¬(¬q) = ¬p ∧ q."
            },
            {
                id: "main-math-ml-t06",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Which expression is equivalent to ¬(p → q)?",
                options: ["¬p ∨ q", "p ∧ ¬q", "¬p ∧ q", "p ∨ q"],
                answer: 1,
                explanation: "Since p → q ≡ ¬p ∨ q, its negation is p ∧ ¬q."
            }
        ]
    }

};

