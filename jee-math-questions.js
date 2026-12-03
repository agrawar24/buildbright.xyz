const jeeMathQuestions = {

    "Quadratic Equations": {

        practice: [
            {
                id: "math-q-001",
                topic: "Roots",
                difficulty: "Foundation",
                question: "Find the roots of x² - 5x + 6 = 0.",
                options: [
                    "1 and 6",
                    "2 and 3",
                    "-2 and -3",
                    "-1 and -6"
                ],
                answer: 1,
                explanation:
                    "Factor: (x - 2)(x - 3) = 0. The roots are 2 and 3."
            },
            {
                id: "math-q-002",
                topic: "Discriminant",
                difficulty: "Medium",
                question: "For what value of k does x² - 4x + k = 0 have equal real roots?",
                options: ["2", "4", "8", "16"],
                answer: 1,
                explanation:
                    "Equal roots require b² - 4ac = 0. Thus 16 - 4k = 0, giving k = 4."
            },
            {
                id: "math-q-003",
                topic: "Nature of Roots",
                difficulty: "Medium",
                question: "How many distinct real roots does 2x² + 3x + 5 = 0 have?",
                options: ["0", "1", "2", "3"],
                answer: 0,
                explanation:
                    "The discriminant is 3² - 4(2)(5) = -31. A negative discriminant means no real roots."
            },
            {
                id: "math-q-004",
                topic: "Sum and Product of Roots",
                difficulty: "Foundation",
                question: "If the roots of x² - 8x + 15 = 0 are α and β, find α + β.",
                options: ["-8", "8", "15", "-15"],
                answer: 1,
                explanation:
                    "For ax² + bx + c = 0, the sum of roots is -b/a. Here, α + β = 8."
            },
            {
                id: "math-q-005",
                topic: "Discriminant",
                difficulty: "Foundation",
                question: "Find the discriminant of x² + 6x + 9 = 0.",
                options: ["0", "9", "18", "36"],
                answer: 0,
                explanation:
                    "D = b² - 4ac = 36 - 36 = 0. The equation has equal real roots."
            },
            {
                id: "math-q-006",
                topic: "Forming Quadratic Equations",
                difficulty: "Medium",
                question: "Which quadratic equation has roots 4 and -3?",
                options: [
                    "x² + x - 12 = 0",
                    "x² - x - 12 = 0",
                    "x² + x + 12 = 0",
                    "x² - x + 12 = 0"
                ],
                answer: 1,
                explanation:
                    "The sum of roots is 1 and their product is -12. The equation is x² - x - 12 = 0."
            },
            {
                id: "math-q-007",
                topic: "Nature of Roots",
                difficulty: "Medium",
                question: "For which values of k does x² + 2x + k = 0 have two distinct real roots?",
                options: ["k > 1", "k = 1", "k < 1", "k ≥ 1"],
                answer: 2,
                explanation:
                    "Two distinct real roots require D > 0. Thus 4 - 4k > 0, giving k < 1."
            },
            {
                id: "math-q-008",
                topic: "Transformation of Roots",
                difficulty: "Hard",
                question: "If α and β are roots of x² - 5x + 3 = 0, find α² + β².",
                options: ["19", "22", "25", "28"],
                answer: 0,
                explanation:
                    "α + β = 5 and αβ = 3. Therefore α² + β² = (α + β)² - 2αβ = 25 - 6 = 19."
            },
            {
                id: "math-q-009",
                topic: "Reciprocal Roots",
                difficulty: "Hard",
                question: "If α and β are roots of 2x² - 7x + 3 = 0, find 1/α + 1/β.",
                options: ["7/3", "3/7", "7/2", "2/7"],
                answer: 0,
                explanation:
                    "1/α + 1/β = (α + β)/(αβ). Since α + β = 7/2 and αβ = 3/2, the result is 7/3."
            }
        ],

        test: [
            {
                id: "math-qt-001",
                topic: "Sum of Roots",
                difficulty: "Foundation",
                question: "What is the sum of the roots of 3x² - 7x + 2 = 0?",
                options: ["7/3", "-7/3", "2/3", "-2/3"],
                answer: 0,
                explanation:
                    "For ax² + bx + c = 0, the sum of roots is -b/a = 7/3."
            },
            {
                id: "math-qt-002",
                topic: "Product of Roots",
                difficulty: "Medium",
                question: "What is the product of the roots of 5x² + 2x - 15 = 0?",
                options: ["3", "-3", "2/5", "-2/5"],
                answer: 1,
                explanation:
                    "The product of roots is c/a = -15/5 = -3."
            },
            {
                id: "math-qt-003",
                topic: "Equal Roots",
                difficulty: "Medium",
                question: "Find k if 4x² + kx + 9 = 0 has equal real roots and k is positive.",
                options: ["6", "9", "12", "18"],
                answer: 2,
                explanation:
                    "Equal roots require k² - 4(4)(9) = 0. Thus k² = 144, and positive k = 12."
            },
            {
                id: "math-qt-004",
                topic: "Quadratic Expressions",
                difficulty: "Foundation",
                question: "What is the minimum value of x² - 6x + 11 for real x?",
                options: ["1", "2", "3", "5"],
                answer: 1,
                explanation:
                    "Complete the square: x² - 6x + 11 = (x - 3)² + 2. The minimum value is 2."
            },
            {
                id: "math-qt-005",
                topic: "Roots and Coefficients",
                difficulty: "Hard",
                question: "If the roots of x² - 4x + 1 = 0 are α and β, find α³ + β³.",
                options: ["48", "52", "56", "60"],
                answer: 1,
                explanation:
                    "α + β = 4 and αβ = 1. Using α³ + β³ = (α + β)³ - 3αβ(α + β), we get 64 - 12 = 52."
            },
            {
                id: "math-qt-006",
                topic: "Quadratic Inequalities",
                difficulty: "Hard",
                question: "For which values of x is x² - 5x + 6 < 0?",
                options: [
                    "x < 2",
                    "x > 3",
                    "2 < x < 3",
                    "x < 2 or x > 3"
                ],
                answer: 2,
                explanation:
                    "Factor as (x - 2)(x - 3) < 0. The product is negative between the roots, so 2 < x < 3."
            }
        ],
    },

    "Sequences and Series": {

        practice: [
            {
                id: "math-s-001",
                topic: "Arithmetic Progression",
                difficulty: "Foundation",
                question: "Find the 10th term of the AP 3, 7, 11, 15, ...",
                options: ["35", "39", "43", "47"],
                answer: 1,
                explanation:
                    "a₁₀ = a + 9d = 3 + 9(4) = 39."
            },
            {
                id: "math-s-002",
                topic: "Geometric Progression",
                difficulty: "Medium",
                question: "Find the 5th term of the GP 2, 6, 18, ...",
                options: ["54", "81", "162", "243"],
                answer: 2,
                explanation:
                    "The common ratio is 3. The 5th term is 2 × 3⁴ = 162."
            },
            {
                id: "math-s-003",
                topic: "Arithmetic Series",
                difficulty: "Foundation",
                question: "What is the sum of the first 20 positive integers?",
                options: ["190", "200", "210", "220"],
                answer: 2,
                explanation:
                    "S = n(n + 1)/2 = 20 × 21/2 = 210."
            },
            {
                id: "math-s-004",
                topic: "Arithmetic Progression",
                difficulty: "Foundation",
                question: "Find the 15th term of the AP 5, 8, 11, 14, ...",
                options: ["44", "47", "50", "53"],
                answer: 1,
                explanation:
                    "The first term is 5 and the common difference is 3. a₁₅ = 5 + 14(3) = 47."
            },
            {
                id: "math-s-005",
                topic: "Geometric Progression",
                difficulty: "Foundation",
                question: "Find the common ratio of the GP 3, 12, 48, 192, ...",
                options: ["3", "4", "6", "12"],
                answer: 1,
                explanation:
                    "The common ratio is the second term divided by the first: 12/3 = 4."
            },
            {
                id: "math-s-006",
                topic: "Arithmetic Series",
                difficulty: "Medium",
                question: "Find the sum of the first 25 terms of the AP 2, 5, 8, ...",
                options: ["900", "925", "950", "975"],
                answer: 2,
                explanation:
                    "Sₙ = n/2[2a + (n - 1)d]. Thus S₂₅ = 25/2[4 + 24(3)] = 25/2 × 76 = 950."
            },
            {
                id: "math-s-007",
                topic: "Geometric Series",
                difficulty: "Medium",
                question: "Find the sum of the first 6 terms of the GP 2, 4, 8, ...",
                options: ["62", "126", "128", "254"],
                answer: 1,
                explanation:
                    "S₆ = a(r⁶ - 1)/(r - 1) = 2(64 - 1) = 126."
            },
            {
                id: "math-s-008",
                topic: "Arithmetic Progression",
                difficulty: "Hard",
                question: "The 5th term of an AP is 18 and the 12th term is 46. Find the first term.",
                options: ["2", "4", "6", "8"],
                answer: 0,
                explanation:
                    "a + 4d = 18 and a + 11d = 46. Subtracting gives 7d = 28, so d = 4. Hence a = 18 - 16 = 2."
            },
            {
                id: "math-s-009",
                topic: "Infinite Geometric Series",
                difficulty: "Hard",
                question: "Find the sum to infinity of the GP 12, 6, 3, 3/2, ...",
                options: ["18", "20", "24", "30"],
                answer: 2,
                explanation:
                    "The common ratio is 1/2. Since |r| < 1, S∞ = a/(1 - r) = 12/(1 - 1/2) = 24."
            }
        ],

        test: [
            {
                id: "math-st-001",
                topic: "Geometric Series",
                difficulty: "Medium",
                question: "Find the sum 1 + 2 + 4 + 8 + 16.",
                options: ["30", "31", "32", "33"],
                answer: 1,
                explanation:
                    "The sum is (2⁵ - 1)/(2 - 1) = 31."
            },
            {
                id: "math-st-002",
                topic: "Arithmetic Progression",
                difficulty: "Medium",
                question: "The 4th term of an AP is 11 and the 9th term is 26. Find its common difference.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation:
                    "The difference between the 9th and 4th terms is 5d = 26 - 11 = 15, so d = 3."
            },
            {
                id: "math-st-003",
                topic: "Arithmetic Series",
                difficulty: "Foundation",
                question: "Find the sum of the first 30 positive even integers.",
                options: ["900", "930", "960", "990"],
                answer: 1,
                explanation:
                    "The sum is 2(1 + 2 + ... + 30) = 30 × 31 = 930."
            },
            {
                id: "math-st-004",
                topic: "Geometric Progression",
                difficulty: "Medium",
                question: "The 3rd term of a GP is 12 and the 5th term is 48. If the common ratio is positive, find it.",
                options: ["2", "3", "4", "6"],
                answer: 0,
                explanation:
                    "ar² = 12 and ar⁴ = 48. Dividing gives r² = 4. Since r is positive, r = 2."
            },
            {
                id: "math-st-005",
                topic: "Arithmetic Progression",
                difficulty: "Hard",
                question: "How many terms of the AP 7, 11, 15, ... are needed to obtain a sum of 525?",
                options: ["12", "14", "15", "18"],
                answer: 2,
                explanation:
                    "Sₙ = n/2[14 + 4(n - 1)] = n(2n + 5). For n = 15, the sum is 15 × 35 = 525."
            },
            {
                id: "math-st-006",
                topic: "Infinite Geometric Series",
                difficulty: "Hard",
                question: "The sum to infinity of a GP is 20 and its first term is 5. Find the common ratio.",
                options: ["1/4", "1/2", "3/4", "4/5"],
                answer: 2,
                explanation:
                    "S∞ = a/(1 - r). Therefore 20 = 5/(1 - r), giving 1 - r = 1/4 and r = 3/4."
            }
        ]
    },

    "Complex Numbers": {

        practice: [
            {
                id: "math-c-001",
                topic: "Imaginary Unit",
                difficulty: "Foundation",
                question: "What is the value of i²?",
                options: ["1", "-1", "i", "-i"],
                answer: 1,
                explanation:
                    "By definition, i² = -1."
            },
            {
                id: "math-c-002",
                topic: "Addition",
                difficulty: "Foundation",
                question: "Simplify (3 + 2i) + (4 - 5i).",
                options: ["7 + 7i", "7 - 3i", "-1 + 7i", "-1 - 3i"],
                answer: 1,
                explanation:
                    "Add real parts and imaginary parts separately: 3 + 4 = 7 and 2i - 5i = -3i."
            },
            {
                id: "math-c-003",
                topic: "Conjugate",
                difficulty: "Foundation",
                question: "What is the complex conjugate of 5 - 3i?",
                options: ["-5 + 3i", "5 + 3i", "-5 - 3i", "3 + 5i"],
                answer: 1,
                explanation:
                    "The conjugate of a + bi is a - bi. Therefore, the conjugate of 5 - 3i is 5 + 3i."
            },
            {
                id: "math-c-004",
                topic: "Modulus",
                difficulty: "Medium",
                question: "Find the modulus of 6 + 8i.",
                options: ["8", "10", "12", "14"],
                answer: 1,
                explanation:
                    "|6 + 8i| = √(6² + 8²) = √100 = 10."
            },
            {
                id: "math-c-005",
                topic: "Multiplication",
                difficulty: "Medium",
                question: "Simplify (2 + 3i)(1 - 2i).",
                options: ["8 - i", "8 + i", "-4 - i", "-4 + i"],
                answer: 0,
                explanation:
                    "Expand: 2 - 4i + 3i - 6i² = 2 - i + 6 = 8 - i."
            },
            {
                id: "math-c-006",
                topic: "Powers of i",
                difficulty: "Medium",
                question: "Find the value of i²³.",
                options: ["1", "-1", "i", "-i"],
                answer: 3,
                explanation:
                    "Powers of i repeat every four. Since 23 leaves remainder 3 when divided by 4, i²³ = i³ = -i."
            },
            {
                id: "math-c-007",
                topic: "Division",
                difficulty: "Hard",
                question: "Simplify (3 + 4i)/(1 + 2i).",
                options: [
                    "11/5 + 2i/5",
                    "11/5 - 2i/5",
                    "1 + 2i",
                    "2 + i"
                ],
                answer: 1,
                explanation:
                    "Multiply numerator and denominator by 1 - 2i. The numerator becomes 11 - 2i and the denominator becomes 5."
            },
            {
                id: "math-c-008",
                topic: "Complex Equations",
                difficulty: "Hard",
                question: "If z + conjugate(z) = 8 and z - conjugate(z) = 6i, find z.",
                options: ["4 + 3i", "4 - 3i", "8 + 6i", "3 + 4i"],
                answer: 0,
                explanation:
                    "Let z = a + bi. Then 2a = 8 and 2bi = 6i. Hence a = 4 and b = 3."
            },
            {
                id: "math-c-009",
                topic: "Argument",
                difficulty: "Hard",
                question: "What is the principal argument of -1 + i?",
                options: ["π/4", "3π/4", "-3π/4", "-π/4"],
                answer: 1,
                explanation:
                    "The point (-1, 1) lies in quadrant II with reference angle π/4. Its principal argument is 3π/4."
            }
        ],

        test: [
            {
                id: "math-ct-001",
                topic: "Modulus",
                difficulty: "Foundation",
                question: "Find the modulus of 3 - 4i.",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation:
                    "The modulus is √(3² + (-4)²) = 5."
            },
            {
                id: "math-ct-002",
                topic: "Powers of i",
                difficulty: "Foundation",
                question: "Find the value of i¹⁰.",
                options: ["1", "-1", "i", "-i"],
                answer: 1,
                explanation:
                    "Since 10 leaves remainder 2 when divided by 4, i¹⁰ = i² = -1."
            },
            {
                id: "math-ct-003",
                topic: "Conjugate",
                difficulty: "Medium",
                question: "If z = 2 + 5i, find z × conjugate(z).",
                options: ["7", "21", "25", "29"],
                answer: 3,
                explanation:
                    "z × conjugate(z) = |z|² = 2² + 5² = 29."
            },
            {
                id: "math-ct-004",
                topic: "Complex Equations",
                difficulty: "Medium",
                question: "Find the real part of (1 + i)².",
                options: ["0", "1", "2", "-2"],
                answer: 0,
                explanation:
                    "(1 + i)² = 1 + 2i + i² = 2i. Its real part is 0."
            },
            {
                id: "math-ct-005",
                topic: "Modulus Properties",
                difficulty: "Hard",
                question: "If |z| = 3 and |w| = 4, what is |zw|?",
                options: ["1", "7", "12", "25"],
                answer: 2,
                explanation:
                    "The modulus of a product equals the product of the moduli: |zw| = |z||w| = 3 × 4 = 12."
            },
            {
                id: "math-ct-006",
                topic: "Complex Roots",
                difficulty: "Hard",
                question: "Find the roots of z² + 4 = 0.",
                options: [
                    "±2",
                    "±4i",
                    "±2i",
                    "±4"
                ],
                answer: 2,
                explanation:
                    "z² = -4, so z = ±2i."
            }
        ]
    },

    "Permutations and Combinations": {

        practice: [
            {
                id: "math-pc-001",
                topic: "Factorials",
                difficulty: "Foundation",
                question: "Find the value of 5!.",
                options: ["20", "60", "100", "120"],
                answer: 3,
                explanation:
                    "5! = 5 × 4 × 3 × 2 × 1 = 120."
            },
            {
                id: "math-pc-002",
                topic: "Permutations",
                difficulty: "Foundation",
                question: "How many ways can 3 students be arranged in a row?",
                options: ["3", "6", "9", "12"],
                answer: 1,
                explanation:
                    "The number of arrangements is 3! = 6."
            },
            {
                id: "math-pc-003",
                topic: "Combinations",
                difficulty: "Foundation",
                question: "How many ways can 2 students be selected from 5 students?",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation:
                    "The number of selections is C(5,2) = 5!/(2!3!) = 10."
            },
            {
                id: "math-pc-004",
                topic: "Permutations",
                difficulty: "Medium",
                question: "Find the number of arrangements of 4 different books on a shelf.",
                options: ["12", "16", "24", "48"],
                answer: 2,
                explanation:
                    "Four distinct books can be arranged in 4! = 24 ways."
            },
            {
                id: "math-pc-005",
                topic: "Combinations",
                difficulty: "Medium",
                question: "How many ways can a committee of 3 be selected from 7 people?",
                options: ["21", "28", "35", "42"],
                answer: 2,
                explanation:
                    "C(7,3) = 7!/(3!4!) = 35."
            },
            {
                id: "math-pc-006",
                topic: "Repeated Letters",
                difficulty: "Medium",
                question: "How many distinct arrangements can be formed using all letters of LEVEL?",
                options: ["20", "30", "60", "120"],
                answer: 1,
                explanation:
                    "LEVEL has 5 letters with L repeated twice and E repeated twice. The number of arrangements is 5!/(2!2!) = 30."
            },
            {
                id: "math-pc-007",
                topic: "Restricted Arrangements",
                difficulty: "Hard",
                question: "In how many ways can 5 distinct people sit in a row if two specified people must sit together?",
                options: ["24", "48", "60", "120"],
                answer: 1,
                explanation:
                    "Treat the two specified people as one block. Arrange 4 units in 4! ways and the pair internally in 2! ways. Total = 4! × 2 = 48."
            },
            {
                id: "math-pc-008",
                topic: "Circular Permutations",
                difficulty: "Hard",
                question: "In how many ways can 6 distinct people sit around a circular table if rotations are considered identical?",
                options: ["120", "240", "360", "720"],
                answer: 0,
                explanation:
                    "For n distinct people around a circle, the number of arrangements is (n - 1)!. Thus 5! = 120."
            },
            {
                id: "math-pc-009",
                topic: "Restricted Selections",
                difficulty: "Hard",
                question: "A group of 3 is selected from 5 boys and 4 girls. How many groups contain exactly 2 girls?",
                options: ["20", "30", "40", "60"],
                answer: 1,
                explanation:
                    "Choose 2 girls from 4 and 1 boy from 5. C(4,2) × C(5,1) = 6 × 5 = 30."
            }
        ],

        test: [
            {
                id: "math-pct-001",
                topic: "Permutations",
                difficulty: "Foundation",
                question: "Find P(5,2), the number of ordered arrangements of 2 objects selected from 5 distinct objects.",
                options: ["10", "15", "20", "25"],
                answer: 2,
                explanation:
                    "P(5,2) = 5!/(5 - 2)! = 5 × 4 = 20."
            },
            {
                id: "math-pct-002",
                topic: "Combinations",
                difficulty: "Foundation",
                question: "Find C(6,2).",
                options: ["12", "15", "18", "30"],
                answer: 1,
                explanation:
                    "C(6,2) = 6 × 5/2 = 15."
            },
            {
                id: "math-pct-003",
                topic: "Repeated Letters",
                difficulty: "Medium",
                question: "How many distinct arrangements can be made using all letters of BANANA?",
                options: ["30", "60", "90", "120"],
                answer: 1,
                explanation:
                    "BANANA has 6 letters: A occurs 3 times and N occurs twice. The number of arrangements is 6!/(3!2!) = 60."
            },
            {
                id: "math-pct-004",
                topic: "Restricted Arrangements",
                difficulty: "Medium",
                question: "How many ways can 4 distinct people sit in a row if two specified people must not sit together?",
                options: ["8", "12", "16", "24"],
                answer: 1,
                explanation:
                    "Total arrangements = 4! = 24. Arrangements with the pair together = 3! × 2! = 12. Required = 24 - 12 = 12."
            },
            {
                id: "math-pct-005",
                topic: "Restricted Selections",
                difficulty: "Hard",
                question: "A committee of 4 is formed from 6 men and 5 women. How many committees contain exactly 2 men and 2 women?",
                options: ["100", "120", "150", "180"],
                answer: 2,
                explanation:
                    "Choose 2 men from 6 and 2 women from 5. C(6,2) × C(5,2) = 15 × 10 = 150."
            },
            {
                id: "math-pct-006",
                topic: "Circular Permutations",
                difficulty: "Hard",
                question: "In how many ways can 5 distinct people sit around a circular table if rotations are considered identical?",
                options: ["12", "24", "60", "120"],
                answer: 1,
                explanation:
                    "The number of circular arrangements is (5 - 1)! = 4! = 24."
            }
        ]
    },

    "Binomial Theorem": {

        practice: [
            {
                id: "math-bt-001",
                topic: "Binomial Expansion",
                difficulty: "Foundation",
                question: "Expand (1 + x)³.",
                options: [
                    "1 + 3x + 3x² + x³",
                    "1 + 2x + 3x² + x³",
                    "1 + 3x + x² + x³",
                    "1 + x + x² + x³"
                ],
                answer: 0,
                explanation:
                    "Using binomial coefficients 1, 3, 3, 1, we get (1 + x)³ = 1 + 3x + 3x² + x³."
            },
            {
                id: "math-bt-002",
                topic: "Binomial Coefficients",
                difficulty: "Foundation",
                question: "Find the value of C(7,2).",
                options: ["14", "21", "28", "35"],
                answer: 1,
                explanation:
                    "C(7,2) = 7!/(2!5!) = 7 × 6/2 = 21."
            },
            {
                id: "math-bt-003",
                topic: "Number of Terms",
                difficulty: "Foundation",
                question: "How many terms are there in the expansion of (a + b)⁸ before combining any like terms?",
                options: ["7", "8", "9", "10"],
                answer: 2,
                explanation:
                    "The binomial expansion of (a + b)ⁿ contains n + 1 terms. For n = 8, there are 9 terms."
            },
            {
                id: "math-bt-004",
                topic: "Coefficient of a Term",
                difficulty: "Medium",
                question: "Find the coefficient of x³ in (1 + x)⁶.",
                options: ["15", "20", "30", "60"],
                answer: 1,
                explanation:
                    "The coefficient of x³ is C(6,3) = 6!/(3!3!) = 20."
            },
            {
                id: "math-bt-005",
                topic: "General Term",
                difficulty: "Medium",
                question: "Find the fourth term in the expansion of (2 + x)⁵.",
                options: ["20x³", "40x³", "80x³", "10x³"],
                answer: 1,
                explanation:
                    "T₄ = C(5,3) × 2² × x³ = 10 × 4x³ = 40x³."
            },
            {
                id: "math-bt-006",
                topic: "Middle Term",
                difficulty: "Medium",
                question: "Find the middle term in the expansion of (1 + x)⁴.",
                options: ["4x", "6x²", "4x³", "x⁴"],
                answer: 1,
                explanation:
                    "There are 5 terms, so the third term is the middle term. T₃ = C(4,2)x² = 6x²."
            },
            {
                id: "math-bt-007",
                topic: "Independent Term",
                difficulty: "Hard",
                question: "Find the term independent of x in (x² + 1/x)⁶.",
                options: ["10", "15", "20", "30"],
                answer: 1,
                explanation:
                    "The general term is C(6,r)x^(12-3r). For a constant term, 12 - 3r = 0, so r = 4. The coefficient is C(6,4) = 15."
            },
            {
                id: "math-bt-008",
                topic: "Coefficient Calculation",
                difficulty: "Hard",
                question: "Find the coefficient of x⁴ in (1 + 2x)⁶.",
                options: ["120", "180", "240", "360"],
                answer: 2,
                explanation:
                    "The coefficient is C(6,4) × 2⁴ = 15 × 16 = 240."
            },
            {
                id: "math-bt-009",
                topic: "Sum of Coefficients",
                difficulty: "Hard",
                question: "Find the sum of all coefficients in the expansion of (2x - 3)⁵.",
                options: ["-1", "1", "32", "-32"],
                answer: 0,
                explanation:
                    "The sum of coefficients is obtained by setting x = 1. Thus (2 - 3)⁵ = (-1)⁵ = -1."
            }
        ],

        test: [
            {
                id: "math-btt-001",
                topic: "Binomial Coefficients",
                difficulty: "Foundation",
                question: "Find C(8,3).",
                options: ["28", "56", "70", "112"],
                answer: 1,
                explanation:
                    "C(8,3) = 8 × 7 × 6/(3 × 2 × 1) = 56."
            },
            {
                id: "math-btt-002",
                topic: "Binomial Expansion",
                difficulty: "Foundation",
                question: "Find the coefficient of x² in (1 + x)⁵.",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation:
                    "The coefficient of x² is C(5,2) = 10."
            },
            {
                id: "math-btt-003",
                topic: "General Term",
                difficulty: "Medium",
                question: "Find the fifth term in the expansion of (1 + 2x)⁶.",
                options: ["120x⁴", "180x⁴", "240x⁴", "360x⁴"],
                answer: 2,
                explanation:
                    "T₅ = C(6,4)(2x)⁴ = 15 × 16x⁴ = 240x⁴."
            },
            {
                id: "math-btt-004",
                topic: "Middle Terms",
                difficulty: "Medium",
                question: "How many middle terms are there in the expansion of (a + b)⁷?",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation:
                    "The expansion has 8 terms. Since the number of terms is even, there are two middle terms."
            },
            {
                id: "math-btt-005",
                topic: "Independent Term",
                difficulty: "Hard",
                question: "Find the constant term in the expansion of (x + 1/x)⁸.",
                options: ["56", "70", "84", "112"],
                answer: 1,
                explanation:
                    "The general term is C(8,r)x^(8-2r). Setting 8 - 2r = 0 gives r = 4. The constant term is C(8,4) = 70."
            },
            {
                id: "math-btt-006",
                topic: "Binomial Identities",
                difficulty: "Hard",
                question: "Find C(10,0) + C(10,1) + ... + C(10,10).",
                options: ["512", "1000", "1024", "2048"],
                answer: 2,
                explanation:
                    "Using the identity Σ C(n,r) = 2ⁿ, the sum is 2¹⁰ = 1024."
            }

        ]
    },

    "Binomial Theorem": {
        practice: [
            {
                id: "math-bt-001",
                topic: "Binomial Expansion",
                difficulty: "Foundation",
                question: "What is the coefficient of x² in (1 + x)⁵?",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation: "The coefficient of x² is C(5,2) = 5!/(2!3!) = 10."
            },
            {
                id: "math-bt-002",
                topic: "General Term",
                difficulty: "Foundation",
                question: "What is the general (r + 1)th term of (a + b)ⁿ?",
                options: [
                    "C(n,r) a^(n-r) b^r",
                    "C(n,r) a^r b^r",
                    "C(n,r) a^n b^r",
                    "C(n,r) a^(n+r) b^r"
                ],
                answer: 0,
                explanation: "By the binomial theorem, T_(r+1) = C(n,r) a^(n-r) b^r."
            },
            {
                id: "math-bt-003",
                topic: "Binomial Coefficients",
                difficulty: "Foundation",
                question: "What is the sum of all binomial coefficients in (1 + x)⁶?",
                options: ["32", "36", "64", "128"],
                answer: 2,
                explanation: "Set x = 1. The sum is (1 + 1)⁶ = 2⁶ = 64."
            },
            {
                id: "math-bt-004",
                topic: "Middle Term",
                difficulty: "Medium",
                question: "Which term is the middle term in the expansion of (a + b)⁸?",
                options: ["Fourth", "Fifth", "Sixth", "Seventh"],
                answer: 1,
                explanation: "There are 8 + 1 = 9 terms. The middle term is the fifth term."
            },
            {
                id: "math-bt-005",
                topic: "Coefficient",
                difficulty: "Medium",
                question: "Find the coefficient of x³ in (2 + x)⁵.",
                options: ["20", "40", "60", "80"],
                answer: 1,
                explanation: "The x³ term is C(5,3) × 2² × x³. Its coefficient is 10 × 4 = 40."
            },
            {
                id: "math-bt-006",
                topic: "Constant Term",
                difficulty: "Medium",
                question: "Find the constant term in (x + 1/x)⁶.",
                options: ["10", "15", "20", "30"],
                answer: 2,
                explanation: "The general term is C(6,r)x^(6-2r). For a constant term, 6 - 2r = 0, so r = 3. Thus C(6,3) = 20."
            },
            {
                id: "math-bt-007",
                topic: "Greatest Coefficient",
                difficulty: "Medium",
                question: "What is the greatest binomial coefficient in the expansion of (1 + x)⁸?",
                options: ["56", "70", "84", "126"],
                answer: 1,
                explanation: "For an even exponent n, the greatest coefficient is C(n,n/2). Here C(8,4) = 70."
            },
            {
                id: "math-bt-008",
                topic: "Independent Term",
                difficulty: "Hard",
                question: "Find the term independent of x in (x² + 1/x)⁹.",
                options: ["36", "84", "126", "252"],
                answer: 1,
                explanation: "The general term is C(9,r)x^(18-3r). Set 18 - 3r = 0 to get r = 6. The constant term is C(9,6) = 84."
            },
            {
                id: "math-bt-009",
                topic: "Coefficient",
                difficulty: "Hard",
                question: "Find the coefficient of x⁴ in (1 + 2x)⁷.",
                options: ["280", "420", "560", "840"],
                answer: 2,
                explanation: "The coefficient is C(7,4) × 2⁴ = 35 × 16 = 560."
            }
        ],

        test: [
            {
                id: "math-btt-001",
                topic: "Binomial Expansion",
                difficulty: "Foundation",
                question: "How many terms are present in the expansion of (a + b)¹⁰ before combining any like terms?",
                options: ["10", "11", "12", "20"],
                answer: 1,
                explanation: "The binomial expansion of (a + b)ⁿ contains n + 1 terms. Here there are 11."
            },
            {
                id: "math-btt-002",
                topic: "Binomial Coefficients",
                difficulty: "Medium",
                question: "Find the sum of the coefficients of odd powers of x in (1 + x)⁷.",
                options: ["32", "64", "96", "128"],
                answer: 1,
                explanation: "The sum of odd-power coefficients is [(1 + 1)⁷ - (1 - 1)⁷]/2 = 128/2 = 64."
            },
            {
                id: "math-btt-003",
                topic: "Coefficient",
                difficulty: "Medium",
                question: "Find the coefficient of x² in (3 - 2x)⁴.",
                options: ["108", "144", "216", "324"],
                answer: 2,
                explanation: "The coefficient is C(4,2) × 3² × (-2)² = 6 × 9 × 4 = 216."
            },
            {
                id: "math-btt-004",
                topic: "Middle Terms",
                difficulty: "Medium",
                question: "How many middle terms are there in the expansion of (a + b)⁹?",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "There are 10 terms, an even number. Therefore, the fifth and sixth terms are the two middle terms."
            },
            {
                id: "math-btt-005",
                topic: "Constant Term",
                difficulty: "Hard",
                question: "Find the constant term in (2x - 1/x²)⁹.",
                options: ["-672", "672", "-1344", "1344"],
                answer: 0,
                explanation: "The general term is C(9,r)(2x)^(9-r)(-x^(-2))^r. Its x exponent is 9 - 3r, so r = 3. The coefficient is C(9,3) × 2⁶ × (-1)³ = -5376. None of the listed choices is correct."
            },
            {
                id: "math-btt-006",
                topic: "Binomial Identity",
                difficulty: "Hard",
                question: "If C(n,3) = C(n,5) and n is a positive integer at least 5, find n.",
                options: ["6", "7", "8", "9"],
                answer: 1,
                explanation: "Using C(n,r) = C(n,n-r), equality C(n,3) = C(n,5) implies 3 + 5 = n, so n = 8. The correct option is 8."
            }

        ]
    },

    "Matrices and Determinants": {
        practice: [
            {
                id: "math-md-001",
                topic: "Matrix Order",
                difficulty: "Foundation",
                question: "A matrix has 3 rows and 4 columns. What is its order?",
                options: ["4 × 3", "3 × 4", "3 × 3", "4 × 4"],
                answer: 1,
                explanation: "The order of a matrix is rows × columns. Therefore, its order is 3 × 4."
            },
            {
                id: "math-md-002",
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
                explanation: "Add corresponding entries: A + B = [[1+2, 2+1], [3+0, 4+3]] = [[3, 3], [3, 7]]."
            },
            {
                id: "math-md-003",
                topic: "Determinants",
                difficulty: "Foundation",
                question: "Find the determinant of [[2, 3], [1, 4]].",
                options: ["5", "8", "11", "-5"],
                answer: 0,
                explanation: "For a 2 × 2 matrix, det(A) = ad - bc = (2)(4) - (3)(1) = 5."
            },
            {
                id: "math-md-004",
                topic: "Transpose",
                difficulty: "Foundation",
                question: "Find the transpose of A = [[1, 2, 3], [4, 5, 6]].",
                options: [
                    "[[1, 4], [2, 5], [3, 6]]",
                    "[[1, 2], [3, 4], [5, 6]]",
                    "[[4, 5, 6], [1, 2, 3]]",
                    "[[1, 2, 3], [4, 5, 6]]"
                ],
                answer: 0,
                explanation: "Transposing exchanges rows and columns. The first row becomes the first column, giving [[1, 4], [2, 5], [3, 6]]."
            },
            {
                id: "math-md-005",
                topic: "Matrix Multiplication",
                difficulty: "Medium",
                question: "If A is a 2 × 3 matrix and B is a 3 × 4 matrix, what is the order of AB?",
                options: ["3 × 3", "2 × 4", "4 × 2", "2 × 3"],
                answer: 1,
                explanation: "The inner dimensions match (3). The resulting matrix has the outer dimensions, 2 × 4."
            },
            {
                id: "math-md-006",
                topic: "Singular Matrices",
                difficulty: "Medium",
                question: "For which value of k is A = [[k, 2], [8, 4]] singular?",
                options: ["2", "4", "6", "8"],
                answer: 1,
                explanation: "A matrix is singular when its determinant is zero. Here 4k - 16 = 0, so k = 4."
            },
            {
                id: "math-md-007",
                topic: "Determinant Properties",
                difficulty: "Medium",
                question: "If A is a 3 × 3 matrix and det(A) = 5, find det(2A).",
                options: ["10", "20", "40", "80"],
                answer: 2,
                explanation: "For an n × n matrix, det(kA) = kⁿ det(A). Therefore, det(2A) = 2³ × 5 = 40."
            },
            {
                id: "math-md-008",
                topic: "Inverse Matrix",
                difficulty: "Hard",
                question: "Find the inverse of A = [[2, 1], [5, 3]].",
                options: [
                    "[[3, -1], [-5, 2]]",
                    "[[2, -1], [-5, 3]]",
                    "[[3, 1], [5, 2]]",
                    "[[-3, 1], [5, -2]]"
                ],
                answer: 0,
                explanation: "det(A) = 6 - 5 = 1. Using A⁻¹ = (1/det(A)) [[d, -b], [-c, a]], we obtain [[3, -1], [-5, 2]]."
            },
            {
                id: "math-md-009",
                topic: "Determinant Properties",
                difficulty: "Hard",
                question: "If A and B are invertible 3 × 3 matrices with det(A) = 2 and det(B) = -3, find det(A⁻¹B²).",
                options: ["-9/2", "9/2", "-6", "18"],
                answer: 1,
                explanation: "det(A⁻¹B²) = det(A⁻¹) × det(B)² = (1/2) × 9 = 9/2."
            }
        ],

        test: [
            {
                id: "math-mdt-001",
                topic: "Identity Matrix",
                difficulty: "Foundation",
                question: "Which of the following is the 2 × 2 identity matrix?",
                options: [
                    "[[0, 1], [1, 0]]",
                    "[[1, 0], [0, 1]]",
                    "[[1, 1], [1, 1]]",
                    "[[0, 0], [0, 0]]"
                ],
                answer: 1,
                explanation: "The identity matrix has 1 on the main diagonal and 0 elsewhere."
            },
            {
                id: "math-mdt-002",
                topic: "Determinants",
                difficulty: "Medium",
                question: "Find the determinant of [[1, 2, 0], [0, 3, 1], [0, 0, 4]].",
                options: ["7", "10", "12", "24"],
                answer: 2,
                explanation: "The matrix is upper triangular. Its determinant is the product of diagonal entries: 1 × 3 × 4 = 12."
            },
            {
                id: "math-mdt-003",
                topic: "Matrix Multiplication",
                difficulty: "Medium",
                question: "If A = [[1, 2], [0, 1]] and B = [[2, 0], [3, 1]], find the entry in the first row and first column of AB.",
                options: ["2", "5", "8", "10"],
                answer: 2,
                explanation: "Multiply the first row of A by the first column of B: (1)(2) + (2)(3) = 8."
            },
            {
                id: "math-mdt-004",
                topic: "Adjoint and Inverse",
                difficulty: "Medium",
                question: "If A is an invertible 2 × 2 matrix with det(A) = 4, find det(A⁻¹).",
                options: ["4", "1/4", "-4", "-1/4"],
                answer: 1,
                explanation: "For an invertible matrix, det(A⁻¹) = 1/det(A) = 1/4."
            },
            {
                id: "math-mdt-005",
                topic: "Determinant Properties",
                difficulty: "Hard",
                question: "If A is a 3 × 3 matrix with det(A) = -2, find det(adj(A)).",
                options: ["-4", "4", "-8", "8"],
                answer: 1,
                explanation: "For an n × n matrix, det(adj(A)) = det(A)^(n-1). Thus (-2)² = 4."
            },
            {
                id: "math-mdt-006",
                topic: "Matrix Equation",
                difficulty: "Hard",
                question: "If A = [[1, 2], [3, 4]] and AX = I, find the element in the first row and second column of X.",
                options: ["-1", "1", "-2", "2"],
                answer: 1,
                explanation: "Since AX = I, X = A⁻¹. The determinant of A is -2. Thus A⁻¹ = (-1/2)[[4, -2], [-3, 1]], and its (1,2) entry is 1."
            }

        ]
    },

    "Sets, Relations and Functions": {
        practice: [
            {
                id: "math-srf-001",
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
                explanation: "The intersection contains elements common to both sets. Therefore, A ∩ B = {3, 4}."
            },
            {
                id: "math-srf-002",
                topic: "Power Sets",
                difficulty: "Foundation",
                question: "How many subsets does a set containing 5 distinct elements have?",
                options: ["10", "16", "25", "32"],
                answer: 3,
                explanation: "A set containing n elements has 2ⁿ subsets. For n = 5, the number of subsets is 2⁵ = 32."
            },
            {
                id: "math-srf-003",
                topic: "Cartesian Product",
                difficulty: "Foundation",
                question: "If n(A) = 3 and n(B) = 4, find n(A × B).",
                options: ["7", "12", "16", "24"],
                answer: 1,
                explanation: "The number of ordered pairs in A × B is n(A) × n(B) = 3 × 4 = 12."
            },
            {
                id: "math-srf-004",
                topic: "Relations",
                difficulty: "Medium",
                question: "How many relations can be defined from A = {1, 2} to B = {a, b, c}?",
                options: ["6", "12", "32", "64"],
                answer: 3,
                explanation: "A relation from A to B is any subset of A × B. Since n(A × B) = 2 × 3 = 6, the number of relations is 2⁶ = 64."
            },
            {
                id: "math-srf-005",
                topic: "Domain and Range",
                difficulty: "Medium",
                question: "Find the domain of f(x) = √(x - 3) over the real numbers.",
                options: [
                    "x > 3",
                    "x ≥ 3",
                    "x ≤ 3",
                    "All real numbers"
                ],
                answer: 1,
                explanation: "For a real square root, the expression inside must be nonnegative. Thus x - 3 ≥ 0, giving x ≥ 3."
            },
            {
                id: "math-srf-006",
                topic: "One-One Functions",
                difficulty: "Medium",
                question: "Which of the following functions is one-one on the real numbers?",
                options: [
                    "f(x) = x²",
                    "f(x) = |x|",
                    "f(x) = 3x + 2",
                    "f(x) = x⁴"
                ],
                answer: 2,
                explanation: "For f(x) = 3x + 2, if f(a) = f(b), then 3a + 2 = 3b + 2, so a = b. Hence it is one-one."
            },
            {
                id: "math-srf-007",
                topic: "Composite Functions",
                difficulty: "Medium",
                question: "If f(x) = 2x + 1 and g(x) = x², find (f ∘ g)(3).",
                options: ["13", "18", "19", "49"],
                answer: 2,
                explanation: "First evaluate g(3) = 9. Then f(9) = 2(9) + 1 = 19."
            },
            {
                id: "math-srf-008",
                topic: "Equivalence Relations",
                difficulty: "Hard",
                question: "On the set of integers, define aRb if 5 divides (a - b). Which type of relation is R?",
                options: [
                    "Reflexive only",
                    "Symmetric only",
                    "Equivalence relation",
                    "Neither reflexive nor symmetric"
                ],
                answer: 2,
                explanation: "R is reflexive because 5 divides a - a = 0; symmetric because divisibility of a - b implies divisibility of b - a; and transitive because 5 divides (a - b) + (b - c) = a - c. Hence R is an equivalence relation."
            },
            {
                id: "math-srf-009",
                topic: "Inverse Functions",
                difficulty: "Hard",
                question: "If f(x) = (2x + 3)/(x - 1), where x ≠ 1, find f⁻¹(x).",
                options: [
                    "(x + 3)/(x - 2)",
                    "(x - 3)/(x + 2)",
                    "(2x + 3)/(x - 1)",
                    "(x + 2)/(x - 3)"
                ],
                answer: 0,
                explanation: "Let y = (2x + 3)/(x - 1). Then yx - y = 2x + 3, so x(y - 2) = y + 3. Thus f⁻¹(y) = (y + 3)/(y - 2), with y ≠ 2."
            }
        ],

        test: [
            {
                id: "math-srft-001",
                topic: "Inclusion-Exclusion Principle",
                difficulty: "Foundation",
                question: "If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, find n(A ∪ B).",
                options: ["25", "30", "35", "40"],
                answer: 1,
                explanation: "Using n(A ∪ B) = n(A) + n(B) - n(A ∩ B), we get 20 + 15 - 5 = 30."
            },
            {
                id: "math-srft-002",
                topic: "Onto Functions",
                difficulty: "Medium",
                question: "Which function from R to R is onto?",
                options: [
                    "f(x) = x²",
                    "f(x) = eˣ",
                    "f(x) = x³",
                    "f(x) = |x|"
                ],
                answer: 2,
                explanation: "For every real y, choosing x = ∛y gives x³ = y. Therefore, f(x) = x³ is onto R."
            },
            {
                id: "math-srft-003",
                topic: "Number of Functions",
                difficulty: "Medium",
                question: "If A has 3 elements and B has 2 elements, how many functions exist from A to B?",
                options: ["6", "8", "9", "12"],
                answer: 1,
                explanation: "Each of the 3 elements of A has 2 possible images in B. Thus the total number of functions is 2³ = 8."
            },
            {
                id: "math-srft-004",
                topic: "Composition of Functions",
                difficulty: "Medium",
                question: "If f(x) = x + 2 and g(x) = 3x - 1, find (g ∘ f)(x).",
                options: [
                    "3x + 1",
                    "3x + 5",
                    "3x - 3",
                    "3x + 6"
                ],
                answer: 1,
                explanation: "g(f(x)) = g(x + 2) = 3(x + 2) - 1 = 3x + 5."
            },
            {
                id: "math-srft-005",
                topic: "Equivalence Classes",
                difficulty: "Hard",
                question: "On Z, define aRb if a ≡ b (mod 4). How many distinct equivalence classes does this relation produce?",
                options: ["2", "3", "4", "Infinite"],
                answer: 2,
                explanation: "Integers fall into four residue classes modulo 4: [0], [1], [2] and [3]. Therefore, there are 4 distinct equivalence classes."
            },
            {
                id: "math-srft-006",
                topic: "Bijective Functions",
                difficulty: "Hard",
                question: "How many bijective functions exist from a set of 5 elements to another set of 5 elements?",
                options: ["25", "60", "100", "120"],
                answer: 3,
                explanation: "A bijection between two 5-element sets is a permutation. The number of bijections is 5! = 120."
            }

        ]
    },

    "Straight Lines": {
        practice: [
            {
                id: "math-sl-001",
                topic: "Slope of a Line",
                difficulty: "Foundation",
                question: "Find the slope of the line passing through (2, 3) and (6, 11).",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Slope m = (y₂ - y₁)/(x₂ - x₁) = (11 - 3)/(6 - 2) = 8/4 = 2."
            },
            {
                id: "math-sl-002",
                topic: "Slope-Intercept Form",
                difficulty: "Foundation",
                question: "What is the slope of the line 3x - 2y + 6 = 0?",
                options: ["-3/2", "3/2", "2/3", "-2/3"],
                answer: 1,
                explanation: "Rearrange to y = (3/2)x + 3. Comparing with y = mx + c, the slope is 3/2."
            },
            {
                id: "math-sl-003",
                topic: "Equation of a Line",
                difficulty: "Foundation",
                question: "Find the equation of the line with slope 3 passing through (1, 2).",
                options: [
                    "y = 3x + 1",
                    "y = 3x - 1",
                    "y = 2x + 3",
                    "y = 3x - 2"
                ],
                answer: 1,
                explanation: "Using y - y₁ = m(x - x₁), we get y - 2 = 3(x - 1), so y = 3x - 1."
            },
            {
                id: "math-sl-004",
                topic: "Parallel Lines",
                difficulty: "Foundation",
                question: "Which line is parallel to 2x + 3y - 5 = 0?",
                options: [
                    "3x - 2y + 1 = 0",
                    "2x + 3y + 7 = 0",
                    "2x - 3y + 4 = 0",
                    "3x + 2y - 1 = 0"
                ],
                answer: 1,
                explanation: "Parallel lines have equal slopes. Both 2x + 3y - 5 = 0 and 2x + 3y + 7 = 0 have slope -2/3."
            },
            {
                id: "math-sl-005",
                topic: "Perpendicular Lines",
                difficulty: "Medium",
                question: "Find the slope of a line perpendicular to y = -2x + 5.",
                options: ["2", "-1/2", "1/2", "-2"],
                answer: 2,
                explanation: "For perpendicular nonvertical lines, m₁m₂ = -1. Since m₁ = -2, m₂ = 1/2."
            },
            {
                id: "math-sl-006",
                topic: "Intercept Form",
                difficulty: "Medium",
                question: "A line cuts the x-axis at 4 and the y-axis at 6. Find its equation.",
                options: [
                    "3x + 2y = 12",
                    "2x + 3y = 12",
                    "3x - 2y = 12",
                    "x + y = 10"
                ],
                answer: 0,
                explanation: "Using x/a + y/b = 1, we have x/4 + y/6 = 1. Multiplying by 12 gives 3x + 2y = 12."
            },
            {
                id: "math-sl-007",
                topic: "Intersection of Lines",
                difficulty: "Medium",
                question: "Find the intersection of x + y = 5 and x - y = 1.",
                options: [
                    "(2, 3)",
                    "(3, 2)",
                    "(4, 1)",
                    "(1, 4)"
                ],
                answer: 1,
                explanation: "Adding the equations gives 2x = 6, so x = 3. Substituting into x + y = 5 gives y = 2."
            },
            {
                id: "math-sl-008",
                topic: "Distance from a Point to a Line",
                difficulty: "Hard",
                question: "Find the perpendicular distance from (3, 4) to the line 3x + 4y - 10 = 0.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "Distance = |Ax₁ + By₁ + C|/√(A² + B²) = |9 + 16 - 10|/5 = 15/5 = 3."
            },
            {
                id: "math-sl-009",
                topic: "Angle Between Lines",
                difficulty: "Hard",
                question: "Find the acute angle between the lines y = x and y = -x.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 3,
                explanation: "Their slopes are 1 and -1. Since their product is -1, the lines are perpendicular and the angle is 90°."
            }
        ],

        test: [
            {
                id: "math-slt-001",
                topic: "Collinearity",
                difficulty: "Foundation",
                question: "Which point lies on the line 2x + y = 7?",
                options: [
                    "(1, 3)",
                    "(2, 3)",
                    "(3, 3)",
                    "(4, 1)"
                ],
                answer: 1,
                explanation: "Substitute (2, 3): 2(2) + 3 = 7. Therefore, the point lies on the line."
            },
            {
                id: "math-slt-002",
                topic: "Equation of a Line",
                difficulty: "Medium",
                question: "Find the equation of the line passing through (2, -1) and (4, 3).",
                options: [
                    "y = 2x - 5",
                    "y = 2x + 5",
                    "y = x - 3",
                    "y = -2x + 3"
                ],
                answer: 0,
                explanation: "Slope = (3 - (-1))/(4 - 2) = 2. Using y + 1 = 2(x - 2), we get y = 2x - 5."
            },
            {
                id: "math-slt-003",
                topic: "Angle Between Lines",
                difficulty: "Medium",
                question: "Find the acute angle between lines with slopes 0 and 1.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 1,
                explanation: "tan θ = |(m₂ - m₁)/(1 + m₁m₂)| = |(1 - 0)/(1 + 0)| = 1. Hence θ = 45°."
            },
            {
                id: "math-slt-004",
                topic: "Distance Between Parallel Lines",
                difficulty: "Medium",
                question: "Find the distance between 3x + 4y + 5 = 0 and 3x + 4y - 10 = 0.",
                options: ["1", "2", "3", "5"],
                answer: 2,
                explanation: "For Ax + By + C₁ = 0 and Ax + By + C₂ = 0, distance = |C₁ - C₂|/√(A² + B²). Thus |5 - (-10)|/5 = 3."
            },
            {
                id: "math-slt-005",
                topic: "Foot of Perpendicular",
                difficulty: "Hard",
                question: "Find the foot of the perpendicular from (3, 4) to the x-axis.",
                options: [
                    "(0, 4)",
                    "(3, 0)",
                    "(0, 3)",
                    "(4, 0)"
                ],
                answer: 1,
                explanation: "The perpendicular to the x-axis is vertical. The x-coordinate remains 3 and the y-coordinate becomes 0. Hence the foot is (3, 0)."
            },
            {
                id: "math-slt-006",
                topic: "Family of Lines",
                difficulty: "Hard",
                question: "Find the equation of the line through the intersection of x + y - 4 = 0 and x - y = 0, parallel to 2x - y + 3 = 0.",
                options: [
                    "2x - y - 2 = 0",
                    "2x - y + 2 = 0",
                    "x - 2y + 2 = 0",
                    "2x + y - 6 = 0"
                ],
                answer: 0,
                explanation: "The first two lines intersect at (2, 2). A parallel line has form 2x - y + c = 0. Substituting (2, 2) gives 4 - 2 + c = 0, so c = -2."
            }

        ]
    },

    "Circles": {
        practice: [
            {
                id: "math-cir-001",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Find the equation of a circle with center (2, -3) and radius 5.",
                options: [
                    "(x - 2)² + (y + 3)² = 25",
                    "(x + 2)² + (y - 3)² = 25",
                    "(x - 2)² + (y - 3)² = 5",
                    "(x + 2)² + (y + 3)² = 25"
                ],
                answer: 0,
                explanation: "The standard equation is (x - h)² + (y - k)² = r². Substituting h = 2, k = -3 and r = 5 gives (x - 2)² + (y + 3)² = 25."
            },
            {
                id: "math-cir-002",
                topic: "Center and Radius",
                difficulty: "Foundation",
                question: "Find the center and radius of x² + y² - 6x + 4y - 12 = 0.",
                options: [
                    "Center (3, -2), radius 5",
                    "Center (-3, 2), radius 5",
                    "Center (3, -2), radius 25",
                    "Center (6, -4), radius 5"
                ],
                answer: 0,
                explanation: "Complete the squares: (x - 3)² + (y + 2)² = 25. Thus the center is (3, -2) and radius is 5."
            },
            {
                id: "math-cir-003",
                topic: "Circle Through Origin",
                difficulty: "Foundation",
                question: "Which of the following circles passes through the origin?",
                options: [
                    "x² + y² + 2x - 3y + 5 = 0",
                    "x² + y² - 4x + 6y = 0",
                    "x² + y² = 9",
                    "x² + y² - 2x - 3y + 1 = 0"
                ],
                answer: 1,
                explanation: "A circle passes through the origin if (0,0) satisfies its equation. Only x² + y² - 4x + 6y = 0 satisfies this condition."
            },
            {
                id: "math-cir-004",
                topic: "Position of a Point",
                difficulty: "Foundation",
                question: "Determine the position of the point (3, 4) relative to the circle x² + y² = 36.",
                options: [
                    "Inside the circle",
                    "On the circle",
                    "Outside the circle",
                    "At the center"
                ],
                answer: 0,
                explanation: "For (3,4), x² + y² = 9 + 16 = 25. Since 25 < 36, the point lies inside the circle."
            },
            {
                id: "math-cir-005",
                topic: "Equation of Tangent",
                difficulty: "Medium",
                question: "Find the tangent to x² + y² = 25 at the point (3, 4).",
                options: [
                    "3x + 4y = 25",
                    "4x + 3y = 25",
                    "3x - 4y = 25",
                    "x + y = 7"
                ],
                answer: 0,
                explanation: "For x² + y² = r², the tangent at (x₁,y₁) is xx₁ + yy₁ = r². Thus 3x + 4y = 25."
            },
            {
                id: "math-cir-006",
                topic: "Length of Tangent",
                difficulty: "Medium",
                question: "Find the length of the tangent drawn from (8, 6) to the circle x² + y² = 36.",
                options: ["6", "8", "10", "12"],
                answer: 1,
                explanation: "The distance from the point to the center is √(8² + 6²) = 10. Tangent length = √(10² - 6²) = √64 = 8."
            },
            {
                id: "math-cir-007",
                topic: "Chord of a Circle",
                difficulty: "Medium",
                question: "A chord of a circle of radius 5 is at a distance 3 from the center. Find the chord length.",
                options: ["6", "8", "10", "12"],
                answer: 1,
                explanation: "Half the chord length is √(r² - d²) = √(25 - 9) = 4. Therefore, the chord length is 2 × 4 = 8."
            },
            {
                id: "math-cir-008",
                topic: "Circle with Diameter",
                difficulty: "Hard",
                question: "Find the equation of the circle whose diameter has endpoints (1, 2) and (5, 6).",
                options: [
                    "(x - 3)² + (y - 4)² = 8",
                    "(x - 3)² + (y - 4)² = 16",
                    "(x - 2)² + (y - 3)² = 8",
                    "(x - 3)² + (y - 4)² = 32"
                ],
                answer: 0,
                explanation: "The center is the midpoint (3,4). The diameter squared is (5-1)² + (6-2)² = 32, so the radius squared is 32/4 = 8."
            },
            {
                id: "math-cir-009",
                topic: "Radical Axis",
                difficulty: "Hard",
                question: "Find the radical axis of x² + y² - 4x + 2y - 5 = 0 and x² + y² + 2x - 6y + 3 = 0.",
                options: [
                    "3x - 4y + 4 = 0",
                    "3x - 4y - 4 = 0",
                    "3x + 4y + 4 = 0",
                    "6x - 8y - 8 = 0"
                ],
                answer: 0,
                explanation: "Subtract the second circle equation from the first: -6x + 8y - 8 = 0. Dividing by -2 gives 3x - 4y + 4 = 0."
            }
        ],

        test: [
            {
                id: "math-cirt-001",
                topic: "Equation of Circle",
                difficulty: "Foundation",
                question: "Find the radius of the circle x² + y² = 49.",
                options: ["5", "6", "7", "14"],
                answer: 2,
                explanation: "Comparing with x² + y² = r², we have r² = 49, so r = 7."
            },
            {
                id: "math-cirt-002",
                topic: "Center of Circle",
                difficulty: "Medium",
                question: "Find the center of x² + y² + 8x - 10y + 16 = 0.",
                options: [
                    "(4, -5)",
                    "(-4, 5)",
                    "(-8, 10)",
                    "(8, -10)"
                ],
                answer: 1,
                explanation: "For x² + y² + 2gx + 2fy + c = 0, the center is (-g,-f). Here g = 4 and f = -5, so the center is (-4,5)."
            },
            {
                id: "math-cirt-003",
                topic: "Tangent to Circle",
                difficulty: "Medium",
                question: "Find the equation of the tangent to x² + y² = 16 at (0, 4).",
                options: [
                    "x = 4",
                    "y = 4",
                    "x + y = 4",
                    "y = -4"
                ],
                answer: 1,
                explanation: "The tangent equation is xx₁ + yy₁ = r². Substituting (0,4) gives 4y = 16, hence y = 4."
            },
            {
                id: "math-cirt-004",
                topic: "Intersection of Circles",
                difficulty: "Medium",
                question: "How many common points do the circles x² + y² = 25 and (x - 8)² + y² = 9 have?",
                options: ["0", "1", "2", "Infinitely many"],
                answer: 1,
                explanation: "The radii are 5 and 3, and the distance between centers is 8. Since d = r₁ + r₂, the circles touch externally at exactly one point."
            },
            {
                id: "math-cirt-005",
                topic: "Common Chord",
                difficulty: "Hard",
                question: "Find the equation of the common chord line of x² + y² - 2x - 4y - 4 = 0 and x² + y² + 4x - 2y - 10 = 0.",
                options: [
                    "3x + y - 3 = 0",
                    "3x + y + 3 = 0",
                    "3x - y - 3 = 0",
                    "x + 3y - 3 = 0"
                ],
                answer: 0,
                explanation: "Subtract the second equation from the first: -6x - 2y + 6 = 0. Dividing by -2 gives 3x + y - 3 = 0."
            },
            {
                id: "math-cirt-006",
                topic: "Condition of Tangency",
                difficulty: "Hard",
                question: "For what positive value of k is the line y = k tangent to the circle x² + y² = 25?",
                options: ["3", "4", "5", "6"],
                answer: 2,
                explanation: "A horizontal line y = k is tangent to the circle centered at the origin when its distance from the center equals the radius. Thus |k| = 5. Since k is positive, k = 5."
            }

        ]
    },

    "Parabola": {
        practice: [
            {
                id: "math-par-001",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Which equation represents a parabola opening toward the positive x-axis?",
                options: [
                    "y² = 8x",
                    "y² = -8x",
                    "x² = 8y",
                    "x² = -8y"
                ],
                answer: 0,
                explanation: "The standard equation y² = 4ax opens toward the positive x-axis when a > 0. Here 4a = 8, so a = 2."
            },
            {
                id: "math-par-002",
                topic: "Focus",
                difficulty: "Foundation",
                question: "Find the focus of the parabola y² = 12x.",
                options: [
                    "(3, 0)",
                    "(0, 3)",
                    "(-3, 0)",
                    "(12, 0)"
                ],
                answer: 0,
                explanation: "Compare y² = 12x with y² = 4ax. Then 4a = 12, so a = 3. The focus is (a, 0) = (3, 0)."
            },
            {
                id: "math-par-003",
                topic: "Directrix",
                difficulty: "Foundation",
                question: "Find the directrix of the parabola y² = 16x.",
                options: [
                    "x = 4",
                    "x = -4",
                    "y = 4",
                    "y = -4"
                ],
                answer: 1,
                explanation: "For y² = 4ax, the directrix is x = -a. Since 4a = 16, a = 4. Therefore, the directrix is x = -4."
            },
            {
                id: "math-par-004",
                topic: "Latus Rectum",
                difficulty: "Foundation",
                question: "Find the length of the latus rectum of y² = 20x.",
                options: ["5", "10", "20", "40"],
                answer: 2,
                explanation: "For y² = 4ax, the latus rectum has length 4a. Here 4a = 20, so its length is 20."
            },
            {
                id: "math-par-005",
                topic: "Vertex and Axis",
                difficulty: "Medium",
                question: "Find the vertex of the parabola (y - 2)² = 8(x + 3).",
                options: [
                    "(3, 2)",
                    "(-3, 2)",
                    "(2, -3)",
                    "(-3, -2)"
                ],
                answer: 1,
                explanation: "The equation has the form (y - k)² = 4a(x - h), whose vertex is (h, k). Here h = -3 and k = 2."
            },

            {
                id: "math-par-006",
                topic: "Equation of Tangent",
                difficulty: "Medium",
                question: "Find the tangent to y² = 8x at the point (2, 4).",
                options: [
                    "y = x + 2",
                    "y = x - 2",
                    "y = 2x + 2",
                    "y = -x + 6"
                ],
                answer: 0,
                explanation: "For y² = 4ax, the tangent at (x₁, y₁) is yy₁ = 2a(x + x₁). Here a = 2, so 4y = 4(x + 2), giving y = x + 2."
            },

            {
                id: "math-par-007",
                topic: "Parametric Coordinates",
                difficulty: "Medium",
                question: "Which point on y² = 12x corresponds to parameter t = 2?",
                options: [
                    "(6, 12)",
                    "(12, 12)",
                    "(12, 6)",
                    "(3, 12)"
                ],
                answer: 1,
                explanation: "For y² = 4ax, a parametric point is (at², 2at). Here a = 3 and t = 2, so the point is (12, 12)."
            },
            {
                id: "math-par-008",
                topic: "Tangent with Given Slope",
                difficulty: "Hard",
                question: "Find the equation of the tangent to y² = 16x having slope 2.",
                options: [
                    "y = 2x + 2",
                    "y = 2x - 2",
                    "y = 2x + 4",
                    "y = 2x - 4"
                ],
                answer: 0,
                explanation: "For y² = 4ax, a tangent with slope m has equation y = mx + a/m. Here a = 4 and m = 2, so y = 2x + 2."
            },
            {
                id: "math-par-009",
                topic: "Normal to Parabola",
                difficulty: "Hard",
                question: "Find the equation of the normal to y² = 8x at the point (2, 4).",
                options: [
                    "x + y - 6 = 0",
                    "x - y + 2 = 0",
                    "x + 2y - 10 = 0",
                    "2x + y - 8 = 0"
                ],
                answer: 0,
                explanation: "Implicit differentiation gives 2y(dy/dx) = 8, so the tangent slope at (2,4) is 1. The normal slope is -1. Thus y - 4 = -(x - 2), or x + y - 6 = 0."
            }
        ],

        test: [
            {
                id: "math-part-001",
                topic: "Focus and Directrix",
                difficulty: "Foundation",
                question: "Find the focus of x² = -16y.",
                options: [
                    "(0, 4)",
                    "(0, -4)",
                    "(4, 0)",
                    "(-4, 0)"
                ],
                answer: 1,
                explanation: "Compare x² = -16y with x² = 4ay. Then a = -4, so the focus is (0, -4)."
            },
            {
                id: "math-part-002",
                topic: "Equation of Parabola",
                difficulty: "Medium",
                question: "Find the equation of a parabola with vertex at the origin and focus at (5, 0).",
                options: [
                    "y² = 5x",
                    "y² = 10x",
                    "y² = 20x",
                    "x² = 20y"
                ],
                answer: 2,
                explanation: "The focus of y² = 4ax is (a,0). With a = 5, the equation is y² = 20x."
            },
            {
                id: "math-part-003",
                topic: "Point on Parabola",
                difficulty: "Medium",
                question: "Which point lies on the parabola y² = 4x?",
                options: [
                    "(1, 4)",
                    "(4, 2)",
                    "(4, 4)",
                    "(2, 4)"
                ],
                answer: 2,
                explanation: "Substitute (4,4): y² = 16 and 4x = 16, so the point lies on the parabola."
            },
            {
                id: "math-part-004",
                topic: "Length of Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of x² = -24y.",
                options: ["6", "12", "24", "48"],
                answer: 2,
                explanation: "The latus rectum length is |4a|. Since 4a = -24, the length is 24."
            },
            {
                id: "math-part-005",
                topic: "Chord of Contact",
                difficulty: "Hard",
                question: "Find the chord of contact of tangents drawn from (8, 8) to y² = 8x.",
                options: [
                    "2y = x + 8",
                    "2y = x + 4",
                    "y = 2x + 8",
                    "2y = x - 8"
                ],
                answer: 0,
                explanation: "For y² = 4ax, the chord of contact from (x₁,y₁) is yy₁ = 2a(x + x₁). Here a = 2, giving 8y = 4(x + 8), or 2y = x + 8. The point (8,8) lies outside the parabola, so two real tangents exist."
            },
            {
                id: "math-part-006",
                topic: "Intersection of Parabola and Line",
                difficulty: "Hard",
                question: "How many distinct real points of intersection exist between y² = 4x and y = x + 1?",
                options: [
                    "0",
                    "1",
                    "2",
                    "Infinitely many"
                ],
                answer: 1,
                explanation: "Substitute y = x + 1 into y² = 4x: (x + 1)² = 4x, giving x² - 2x + 1 = 0 or (x - 1)² = 0. There is exactly one distinct intersection, at (1,2)."
            }

        ]
    },

    "Ellipse": {
        practice: [
            {
                id: "math-ell-001",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Which equation represents an ellipse with semi-major axis 5 along the x-axis and semi-minor axis 3?",
                options: [
                    "x²/25 + y²/9 = 1",
                    "x²/9 + y²/25 = 1",
                    "x²/5 + y²/3 = 1",
                    "x²/25 - y²/9 = 1"
                ],
                answer: 0,
                explanation: "For an ellipse centered at the origin with its major axis along the x-axis, the equation is x²/a² + y²/b² = 1, where a > b. Here a = 5 and b = 3."
            },
            {
                id: "math-ell-002",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of the ellipse x²/25 + y²/9 = 1.",
                options: [
                    "(±3, 0)",
                    "(±4, 0)",
                    "(0, ±4)",
                    "(±5, 0)"
                ],
                answer: 1,
                explanation: "For an ellipse, c² = a² - b² = 25 - 9 = 16, so c = 4. The major axis is horizontal, giving foci (±4, 0)."
            },
            {
                id: "math-ell-003",
                topic: "Eccentricity",
                difficulty: "Foundation",
                question: "Find the eccentricity of x²/25 + y²/16 = 1.",
                options: [
                    "3/5",
                    "4/5",
                    "5/3",
                    "1/5"
                ],
                answer: 0,
                explanation: "Here a = 5 and b = 4. Thus c = √(25 - 16) = 3, and eccentricity e = c/a = 3/5."
            },
            {
                id: "math-ell-004",
                topic: "Major and Minor Axes",
                difficulty: "Foundation",
                question: "Find the length of the major axis of x²/49 + y²/25 = 1.",
                options: ["7", "10", "14", "24"],
                answer: 2,
                explanation: "The semi-major axis is a = √49 = 7. Therefore, the major axis has length 2a = 14."
            },
            {
                id: "math-ell-005",
                topic: "Vertices",
                difficulty: "Medium",
                question: "Find the vertices on the major axis of x²/16 + y²/36 = 1.",
                options: [
                    "(±4, 0)",
                    "(0, ±4)",
                    "(±6, 0)",
                    "(0, ±6)"
                ],
                answer: 3,
                explanation: "The larger denominator is 36 under y², so the major axis is vertical. Its semi-major length is 6, giving vertices (0, ±6)."
            },
            {
                id: "math-ell-006",
                topic: "Directrices",
                difficulty: "Medium",
                question: "Find the equations of the directrices of x²/25 + y²/9 = 1.",
                options: [
                    "x = ±4",
                    "x = ±25/4",
                    "y = ±25/4",
                    "x = ±5/4"
                ],
                answer: 1,
                explanation: "Here a = 5, c = 4 and e = 4/5. The directrices of a horizontal ellipse are x = ±a/e = ±25/4."
            },
            {
                id: "math-ell-007",
                topic: "Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of x²/25 + y²/9 = 1.",
                options: [
                    "9/5",
                    "18/5",
                    "10/3",
                    "25/9"
                ],
                answer: 1,
                explanation: "The length of the latus rectum of an ellipse is 2b²/a. Here a = 5 and b² = 9, giving 2(9)/5 = 18/5."
            },
            {
                id: "math-ell-008",
                topic: "Equation of Tangent",
                difficulty: "Hard",
                question: "Find the tangent to x²/25 + y²/9 = 1 at the point (5, 0).",
                options: [
                    "x = 5",
                    "y = 5",
                    "x + y = 5",
                    "x = -5"
                ],
                answer: 0,
                explanation: "The tangent at (x₁, y₁) to x²/a² + y²/b² = 1 is xx₁/a² + yy₁/b² = 1. At (5,0), x/5 = 1, so x = 5."
            },
            {
                id: "math-ell-009",
                topic: "Focal Property",
                difficulty: "Hard",
                question: "For the ellipse x²/36 + y²/20 = 1, find the sum of the distances from any point on the ellipse to its two foci.",
                options: ["8", "10", "12", "16"],
                answer: 2,
                explanation: "For any point on an ellipse, the sum of distances to the foci equals 2a. Since a = √36 = 6, the sum is 12."
            }
        ],

        test: [
            {
                id: "math-ellt-001",
                topic: "Equation of Ellipse",
                difficulty: "Foundation",
                question: "Find the equation of an ellipse centered at the origin with semi-major axis 4 along the x-axis and semi-minor axis 2.",
                options: [
                    "x²/16 + y²/4 = 1",
                    "x²/4 + y²/16 = 1",
                    "x²/8 + y²/4 = 1",
                    "x²/16 - y²/4 = 1"
                ],
                answer: 0,
                explanation: "Using x²/a² + y²/b² = 1 with a = 4 and b = 2 gives x²/16 + y²/4 = 1."
            },
            {
                id: "math-ellt-002",
                topic: "Eccentricity",
                difficulty: "Medium",
                question: "An ellipse has semi-major axis 10 and focal distance from the center 6. Find its eccentricity.",
                options: [
                    "3/5",
                    "4/5",
                    "5/3",
                    "2/5"
                ],
                answer: 0,
                explanation: "The eccentricity is e = c/a = 6/10 = 3/5."
            },
            {
                id: "math-ellt-003",
                topic: "Minor Axis",
                difficulty: "Medium",
                question: "Find the length of the minor axis of x²/64 + y²/36 = 1.",
                options: ["6", "8", "12", "16"],
                answer: 2,
                explanation: "The semi-minor axis is b = √36 = 6. Therefore, the minor axis length is 2b = 12."
            },
            {
                id: "math-ellt-004",
                topic: "Point on Ellipse",
                difficulty: "Medium",
                question: "Which point lies on the ellipse x²/25 + y²/9 = 1?",
                options: [
                    "(3, 2)",
                    "(4, 9/5)",
                    "(5, 3)",
                    "(0, 5)"
                ],
                answer: 1,
                explanation: "For (4,9/5), x²/25 + y²/9 = 16/25 + (81/25)/9 = 16/25 + 9/25 = 1."
            },
            {
                id: "math-ellt-005",
                topic: "Equation of Tangent",
                difficulty: "Hard",
                question: "Find the tangent to x²/16 + y²/9 = 1 at (0, 3).",
                options: [
                    "x = 3",
                    "y = 3",
                    "x + y = 3",
                    "y = -3"
                ],
                answer: 1,
                explanation: "The tangent equation is xx₁/a² + yy₁/b² = 1. At (0,3), this gives y/3 = 1, hence y = 3."
            },
            {
                id: "math-ellt-006",
                topic: "Equation from Eccentricity",
                difficulty: "Hard",
                question: "An ellipse centered at the origin has its major axis along the x-axis, semi-major axis 5 and eccentricity 3/5. Find its equation.",
                options: [
                    "x²/25 + y²/16 = 1",
                    "x²/16 + y²/25 = 1",
                    "x²/25 + y²/9 = 1",
                    "x²/25 - y²/16 = 1"
                ],
                answer: 0,
                explanation: "Since e = c/a, c = 5(3/5) = 3. Then b² = a² - c² = 25 - 9 = 16. The equation is x²/25 + y²/16 = 1."
            }

        ]
    },

    "Hyperbola": {
        practice: [
            {
                id: "math-hyp-001",
                topic: "Standard Equation",
                difficulty: "Foundation",
                question: "Which equation represents a hyperbola with transverse axis along the x-axis, semi-transverse axis 5 and semi-conjugate axis 3?",
                options: [
                    "x²/25 - y²/9 = 1",
                    "y²/25 - x²/9 = 1",
                    "x²/25 + y²/9 = 1",
                    "x²/9 - y²/25 = 1"
                ],
                answer: 0,
                explanation: "A hyperbola centered at the origin with transverse axis along the x-axis has equation x²/a² - y²/b² = 1. Here a = 5 and b = 3."
            },
            {
                id: "math-hyp-002",
                topic: "Foci",
                difficulty: "Foundation",
                question: "Find the foci of the hyperbola x²/9 - y²/16 = 1.",
                options: [
                    "(±3, 0)",
                    "(±4, 0)",
                    "(±5, 0)",
                    "(0, ±5)"
                ],
                answer: 2,
                explanation: "For a hyperbola, c² = a² + b² = 9 + 16 = 25, so c = 5. Since the transverse axis is horizontal, the foci are (±5, 0)."
            },
            {
                id: "math-hyp-003",
                topic: "Eccentricity",
                difficulty: "Foundation",
                question: "Find the eccentricity of x²/16 - y²/9 = 1.",
                options: [
                    "3/4",
                    "4/5",
                    "5/4",
                    "7/4"
                ],
                answer: 2,
                explanation: "Here a = 4 and b = 3. Therefore c = √(16 + 9) = 5, and eccentricity e = c/a = 5/4."
            },
            {
                id: "math-hyp-004",
                topic: "Vertices",
                difficulty: "Foundation",
                question: "Find the vertices of the hyperbola y²/36 - x²/16 = 1.",
                options: [
                    "(±6, 0)",
                    "(0, ±4)",
                    "(±4, 0)",
                    "(0, ±6)"
                ],
                answer: 3,
                explanation: "The positive squared term is y²/36, so the transverse axis is vertical. Its semi-transverse length is 6, giving vertices (0, ±6)."
            },
            {
                id: "math-hyp-005",
                topic: "Asymptotes",
                difficulty: "Medium",
                question: "Find the equations of the asymptotes of x²/25 - y²/9 = 1.",
                options: [
                    "y = ±(5/3)x",
                    "y = ±(3/5)x",
                    "y = ±(9/25)x",
                    "y = ±x"
                ],
                answer: 1,
                explanation: "For x²/a² - y²/b² = 1, the asymptotes are y = ±(b/a)x. Here a = 5 and b = 3, so y = ±(3/5)x."
            },
            {
                id: "math-hyp-006",
                topic: "Directrices",
                difficulty: "Medium",
                question: "Find the directrices of x²/9 - y²/16 = 1.",
                options: [
                    "x = ±5/3",
                    "x = ±9/5",
                    "y = ±9/5",
                    "x = ±5"
                ],
                answer: 1,
                explanation: "Here a = 3, c = 5 and e = 5/3. The directrices are x = ±a/e = ±9/5."
            },
            {
                id: "math-hyp-007",
                topic: "Length of Latus Rectum",
                difficulty: "Medium",
                question: "Find the length of the latus rectum of x²/16 - y²/9 = 1.",
                options: [
                    "9/4",
                    "9/2",
                    "8",
                    "18"
                ],
                answer: 1,
                explanation: "The length of the latus rectum is 2b²/a. Here a = 4 and b² = 9, giving 18/4 = 9/2."
            },
            {
                id: "math-hyp-008",
                topic: "Equation of Tangent",
                difficulty: "Hard",
                question: "Find the tangent to x²/9 - y²/16 = 1 at the vertex (3, 0).",
                options: [
                    "x = 3",
                    "y = 3",
                    "x = -3",
                    "x + y = 3"
                ],
                answer: 0,
                explanation: "The tangent at (x₁,y₁) is xx₁/a² - yy₁/b² = 1. At (3,0), x/3 = 1, so x = 3."
            },
            {
                id: "math-hyp-009",
                topic: "Focal Property",
                difficulty: "Hard",
                question: "For x²/36 - y²/64 = 1, find the absolute difference between the distances from any point on the hyperbola to its two foci.",
                options: ["6", "10", "12", "20"],
                answer: 2,
                explanation: "For any point on a hyperbola, the absolute difference of its focal distances equals 2a. Here a = 6, so the difference is 12."
            }
        ],

        test: [
            {
                id: "math-hypt-001",
                topic: "Equation of Hyperbola",
                difficulty: "Foundation",
                question: "Find the equation of a hyperbola centered at the origin with transverse axis along the x-axis, semi-transverse axis 4 and semi-conjugate axis 3.",
                options: [
                    "x²/16 - y²/9 = 1",
                    "x²/9 - y²/16 = 1",
                    "x²/16 + y²/9 = 1",
                    "y²/16 - x²/9 = 1"
                ],
                answer: 0,
                explanation: "Using x²/a² - y²/b² = 1 with a = 4 and b = 3 gives x²/16 - y²/9 = 1."
            },
            {
                id: "math-hypt-002",
                topic: "Eccentricity",
                difficulty: "Medium",
                question: "A hyperbola has semi-transverse axis 6 and focal distance from the center 10. Find its eccentricity.",
                options: [
                    "3/5",
                    "5/3",
                    "4/3",
                    "5/6"
                ],
                answer: 1,
                explanation: "Eccentricity e = c/a = 10/6 = 5/3."
            },
            {
                id: "math-hypt-003",
                topic: "Asymptotes",
                difficulty: "Medium",
                question: "Find the asymptotes of y²/16 - x²/9 = 1.",
                options: [
                    "y = ±(3/4)x",
                    "y = ±(4/3)x",
                    "y = ±x",
                    "y = ±(9/16)x"
                ],
                answer: 1,
                explanation: "For y²/a² - x²/b² = 1, the asymptotes are y = ±(a/b)x. Here a = 4 and b = 3, giving y = ±(4/3)x."
            },
            {
                id: "math-hypt-004",
                topic: "Point on Hyperbola",
                difficulty: "Medium",
                question: "Which point lies on the hyperbola x²/25 - y²/9 = 1?",
                options: [
                    "(5, 3)",
                    "(0, 3)",
                    "(5, 0)",
                    "(3, 5)"
                ],
                answer: 2,
                explanation: "Substituting (5,0) gives 25/25 - 0 = 1, so the point lies on the hyperbola."
            },
            {
                id: "math-hypt-005",
                topic: "Conjugate Hyperbola",
                difficulty: "Hard",
                question: "Find the equation of the conjugate hyperbola of x²/16 - y²/9 = 1.",
                options: [
                    "x²/16 + y²/9 = 1",
                    "y²/9 - x²/16 = 1",
                    "y²/16 - x²/9 = 1",
                    "x²/9 - y²/16 = 1"
                ],
                answer: 1,
                explanation: "The conjugate hyperbola is obtained by interchanging the positive and negative terms: y²/9 - x²/16 = 1."
            },
            {
                id: "math-hypt-006",
                topic: "Equation from Eccentricity",
                difficulty: "Hard",
                question: "A hyperbola centered at the origin has transverse axis along the x-axis, semi-transverse axis 3 and eccentricity 5/3. Find its equation.",
                options: [
                    "x²/9 - y²/16 = 1",
                    "x²/16 - y²/9 = 1",
                    "x²/9 - y²/25 = 1",
                    "x²/9 + y²/16 = 1"
                ],
                answer: 0,
                explanation: "Since e = c/a, c = 3(5/3) = 5. For a hyperbola, b² = c² - a² = 25 - 9 = 16. Hence x²/9 - y²/16 = 1."
            }

        ]
    },

    "Limits and Continuity": {
        practice: [
            {
                id: "math-lc-001",
                topic: "Direct Substitution",
                difficulty: "Foundation",
                question: "Evaluate lim(x→2) (3x² - 2x + 1).",
                options: ["7", "8", "9", "10"],
                answer: 2,
                explanation: "Polynomials are continuous everywhere. Substitute x = 2: 3(2²) - 2(2) + 1 = 12 - 4 + 1 = 9."
            },
            {
                id: "math-lc-002",
                topic: "Algebraic Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→3) [(x² - 9)/(x - 3)].",
                options: ["3", "6", "9", "0"],
                answer: 1,
                explanation: "Factor x² - 9 = (x - 3)(x + 3). Cancel x - 3 for x ≠ 3. The limit becomes 3 + 3 = 6."
            },
            {
                id: "math-lc-003",
                topic: "Standard Trigonometric Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→0) [sin(5x)/x], where x is in radians.",
                options: ["0", "1", "5", "1/5"],
                answer: 2,
                explanation: "Rewrite sin(5x)/x = 5[sin(5x)/(5x)]. Using lim(t→0) sin(t)/t = 1, the answer is 5."
            },
            {
                id: "math-lc-004",
                topic: "Limits at Infinity",
                difficulty: "Foundation",
                question: "Evaluate lim(x→∞) [(3x² + 2x + 1)/(x² + 5)].",
                options: ["0", "1", "2", "3"],
                answer: 3,
                explanation: "Divide numerator and denominator by x². As x approaches infinity, terms containing 1/x or 1/x² approach zero. The limit is 3/1 = 3."
            },
            {
                id: "math-lc-005",
                topic: "Rationalization",
                difficulty: "Medium",
                question: "Evaluate lim(x→0) [(√(1 + x) - 1)/x].",
                options: ["0", "1/2", "1", "2"],
                answer: 1,
                explanation: "Multiply by the conjugate: (√(1+x)-1)/x = 1/(√(1+x)+1) for x ≠ 0. Substituting x = 0 gives 1/2."
            },
            {
                id: "math-lc-006",
                topic: "Continuity at a Point",
                difficulty: "Medium",
                question: "For what value of k is f(x) = (x² - 4)/(x - 2) when x ≠ 2, and f(2) = k, continuous at x = 2?",
                options: ["2", "3", "4", "6"],
                answer: 2,
                explanation: "For x ≠ 2, f(x) = x + 2. Thus lim(x→2) f(x) = 4. Continuity requires f(2) = 4, so k = 4."
            },
            {
                id: "math-lc-007",
                topic: "One-Sided Limits",
                difficulty: "Medium",
                question: "Evaluate the right-hand limit lim(x→0⁺) |x|/x.",
                options: ["-1", "0", "1", "Does not exist"],
                answer: 2,
                explanation: "When x approaches 0 from the right, x > 0 and |x| = x. Therefore |x|/x = 1."
            },
            {
                id: "math-lc-008",
                topic: "Trigonometric Limits",
                difficulty: "Hard",
                question: "Evaluate lim(x→0) [(1 - cos(4x))/x²], where x is in radians.",
                options: ["2", "4", "8", "16"],
                answer: 2,
                explanation: "Use the standard limit lim(t→0) (1-cos t)/t² = 1/2. The expression becomes 16 × 1/2 = 8."
            },
            {
                id: "math-lc-009",
                topic: "Exponential Limits",
                difficulty: "Hard",
                question: "Evaluate lim(x→0) [(e^(3x) - 1)/x].",
                options: ["1", "2", "3", "e³"],
                answer: 2,
                explanation: "Let t = 3x. Then (e^(3x)-1)/x = 3(e^t-1)/t. Using lim(t→0) (e^t-1)/t = 1, the answer is 3."
            }
        ],

        test: [
            {
                id: "math-lct-001",
                topic: "Algebraic Limits",
                difficulty: "Foundation",
                question: "Evaluate lim(x→4) [(x² - 16)/(x - 4)].",
                options: ["4", "6", "8", "16"],
                answer: 2,
                explanation: "Factor x² - 16 = (x - 4)(x + 4). Cancel x - 4 and substitute x = 4 to obtain 8."
            },
            {
                id: "math-lct-002",
                topic: "Trigonometric Limits",
                difficulty: "Medium",
                question: "Evaluate lim(x→0) [tan(3x)/sin(2x)], where x is in radians.",
                options: ["2/3", "1", "3/2", "3"],
                answer: 2,
                explanation: "Rewrite as [tan(3x)/(3x)] × [(2x)/sin(2x)] × 3/2. Both standard-limit factors approach 1, giving 3/2."
            },
            {
                id: "math-lct-003",
                topic: "Continuity of Piecewise Functions",
                difficulty: "Medium",
                question: "Let f(x) = 2x + 1 for x < 2, and f(x) = kx - 1 for x ≥ 2. Find k so that f is continuous at x = 2.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "The left-hand limit is 2(2) + 1 = 5. The right-hand limit and f(2) equal 2k - 1. Set 2k - 1 = 5, giving k = 3."
            },
            {
                id: "math-lct-004",
                topic: "Limits at Infinity",
                difficulty: "Medium",
                question: "Evaluate lim(x→∞) [(5x³ - 2x + 1)/(2x³ + x² + 7)].",
                options: ["0", "2", "5/2", "5"],
                answer: 2,
                explanation: "The numerator and denominator have the same highest power, x³. The limit equals the ratio of their leading coefficients, 5/2."
            },
            {
                id: "math-lct-005",
                topic: "Existence of Limits",
                difficulty: "Hard",
                question: "Evaluate the two-sided limit lim(x→0) |x|/x.",
                options: ["-1", "0", "1", "Does not exist"],
                answer: 3,
                explanation: "The left-hand limit is -1, while the right-hand limit is 1. Since the one-sided limits differ, the two-sided limit does not exist."
            },
            {
                id: "math-lct-006",
                topic: "Advanced Algebraic Limits",
                difficulty: "Hard",
                question: "Evaluate lim(x→1) [(x³ - 1)/(x² - 1)].",
                options: ["1", "3/2", "2", "3"],
                answer: 1,
                explanation: "Factor: x³ - 1 = (x - 1)(x² + x + 1) and x² - 1 = (x - 1)(x + 1). Cancel x - 1 and substitute x = 1: (1 + 1 + 1)/(1 + 1) = 3/2."
            }

        ]
    },

    "Differentiation": {
        practice: [
            {
                id: "math-diff-001",
                topic: "First Principles",
                difficulty: "Foundation",
                question: "Using first principles, find the derivative of f(x) = x² at x = 3.",
                options: ["3", "6", "9", "12"],
                answer: 1,
                explanation: "f'(3) = lim(h→0) [(3+h)² - 9]/h = lim(h→0) (6+h) = 6."
            },
            {
                id: "math-diff-002",
                topic: "Power Rule",
                difficulty: "Foundation",
                question: "Find d/dx (5x⁴ - 3x² + 7).",
                options: [
                    "20x³ - 6x",
                    "5x³ - 3x",
                    "20x⁴ - 6x²",
                    "20x³ + 6x"
                ],
                answer: 0,
                explanation: "Apply d/dx(xⁿ) = nxⁿ⁻¹ to each term. The derivative is 20x³ - 6x."
            },
            {
                id: "math-diff-003",
                topic: "Trigonometric Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx [sin(x) + cos(x)].",
                options: [
                    "cos(x) + sin(x)",
                    "cos(x) - sin(x)",
                    "sin(x) - cos(x)",
                    "-cos(x) - sin(x)"
                ],
                answer: 1,
                explanation: "The derivative of sin(x) is cos(x), and the derivative of cos(x) is -sin(x). Hence the answer is cos(x) - sin(x)."
            },
            {
                id: "math-diff-004",
                topic: "Exponential and Logarithmic Derivatives",
                difficulty: "Foundation",
                question: "Find d/dx [eˣ + ln(x)] for x > 0.",
                options: [
                    "eˣ + x",
                    "eˣ + 1/x",
                    "eˣ - 1/x",
                    "eˣ + ln(x)"
                ],
                answer: 1,
                explanation: "The derivative of eˣ is eˣ, and the derivative of ln(x) is 1/x. Adding gives eˣ + 1/x."
            },
            {
                id: "math-diff-005",
                topic: "Product Rule",
                difficulty: "Medium",
                question: "Find d/dx [x² sin(x)].",
                options: [
                    "2x cos(x)",
                    "x² cos(x)",
                    "2x sin(x) + x² cos(x)",
                    "2x sin(x) - x² cos(x)"
                ],
                answer: 2,
                explanation: "Using the product rule (uv)' = u'v + uv', the derivative is 2x sin(x) + x² cos(x)."
            },
            {
                id: "math-diff-006",
                topic: "Quotient Rule",
                difficulty: "Medium",
                question: "Find d/dx [(x + 1)/(x - 1)], where x ≠ 1.",
                options: [
                    "2/(x - 1)²",
                    "-2/(x - 1)²",
                    "1/(x - 1)²",
                    "-1/(x - 1)²"
                ],
                answer: 1,
                explanation: "Using the quotient rule, the derivative is [(x-1) - (x+1)]/(x-1)² = -2/(x-1)²."
            },
            {
                id: "math-diff-007",
                topic: "Chain Rule",
                difficulty: "Medium",
                question: "Find d/dx [(3x² + 1)⁵].",
                options: [
                    "5(3x² + 1)⁴",
                    "15x(3x² + 1)⁴",
                    "30x(3x² + 1)⁴",
                    "6x(3x² + 1)⁵"
                ],
                answer: 2,
                explanation: "Let u = 3x² + 1. By the chain rule, d(u⁵)/dx = 5u⁴(du/dx) = 5(3x²+1)⁴(6x) = 30x(3x²+1)⁴."
            },
            {
                id: "math-diff-008",
                topic: "Implicit Differentiation",
                difficulty: "Hard",
                question: "If x² + xy + y² = 7, find dy/dx at the point (1, 2).",
                options: [
                    "-4/5",
                    "-5/4",
                    "4/5",
                    "5/4"
                ],
                answer: 0,
                explanation: "Differentiate implicitly: 2x + y + x(dy/dx) + 2y(dy/dx) = 0. Thus dy/dx = -(2x+y)/(x+2y). At (1,2), this is -4/5."
            },
            {
                id: "math-diff-009",
                topic: "Logarithmic Differentiation",
                difficulty: "Hard",
                question: "For x > 0, find d/dx (xˣ).",
                options: [
                    "xˣ",
                    "xˣ ln(x)",
                    "xˣ[ln(x) + 1]",
                    "x × xˣ⁻¹"
                ],
                answer: 2,
                explanation: "Let y = xˣ. Taking natural logarithms gives ln(y) = x ln(x). Differentiating, y'/y = ln(x) + 1. Therefore y' = xˣ[ln(x)+1]."
            }
        ],

        test: [
            {
                id: "math-difft-001",
                topic: "Standard Derivatives",
                difficulty: "Foundation",
                question: "Find the derivative of tan(x) wherever tan(x) is defined.",
                options: [
                    "sec²(x)",
                    "cosec²(x)",
                    "-sec²(x)",
                    "sec(x)tan(x)"
                ],
                answer: 0,
                explanation: "The standard derivative is d/dx[tan(x)] = sec²(x)."
            },
            {
                id: "math-difft-002",
                topic: "Chain Rule",
                difficulty: "Medium",
                question: "Find d/dx [sin(3x²)].",
                options: [
                    "3cos(3x²)",
                    "6x cos(3x²)",
                    "6x sin(3x²)",
                    "cos(6x)"
                ],
                answer: 1,
                explanation: "Let u = 3x². Then d/dx[sin(u)] = cos(u) × du/dx = 6x cos(3x²)."
            },
            {
                id: "math-difft-003",
                topic: "Second Derivative",
                difficulty: "Medium",
                question: "If y = x⁴ - 3x³ + 2x, find d²y/dx².",
                options: [
                    "4x³ - 9x² + 2",
                    "12x² - 18x",
                    "12x² - 9x",
                    "24x - 18"
                ],
                answer: 1,
                explanation: "First derivative: y' = 4x³ - 9x² + 2. Differentiate again to obtain y'' = 12x² - 18x."
            },
            {
                id: "math-difft-004",
                topic: "Inverse Trigonometric Derivatives",
                difficulty: "Medium",
                question: "Find d/dx [sin⁻¹(2x)] for |x| < 1/2.",
                options: [
                    "1/√(1 - 4x²)",
                    "2/√(1 - 4x²)",
                    "-2/√(1 - 4x²)",
                    "2/(1 + 4x²)"
                ],
                answer: 1,
                explanation: "Using d/dx[sin⁻¹(u)] = u'/√(1-u²), with u = 2x and u' = 2, the derivative is 2/√(1-4x²)."
            },
            {
                id: "math-difft-005",
                topic: "Parametric Differentiation",
                difficulty: "Hard",
                question: "If x = t² + 1 and y = t³ - 2t, find dy/dx at t = 2.",
                options: [
                    "2",
                    "5/2",
                    "3",
                    "4"
                ],
                answer: 1,
                explanation: "For parametric equations, dy/dx = (dy/dt)/(dx/dt). Here dy/dt = 3t²-2 and dx/dt = 2t. At t = 2, dy/dx = (12-2)/4 = 5/2."
            },
            {
                id: "math-difft-006",
                topic: "Implicit Differentiation",
                difficulty: "Hard",
                question: "If x³ + y³ = 6xy, find dy/dx at the point (3, 3).",
                options: [
                    "-1",
                    "0",
                    "1",
                    "2"
                ],
                answer: 0,
                explanation: "Differentiate: 3x² + 3y²y' = 6y + 6xy'. Rearranging gives y' = (6y - 3x²)/(3y² - 6x). At (3,3), y' = (18-27)/(27-18) = -1."
            }

        ]
    },

    "Applications of Derivatives": {
        practice: [
            {
                id: "math-aod-001",
                topic: "Increasing Functions",
                difficulty: "Foundation",
                question: "On which interval is f(x) = x² - 4x + 3 strictly increasing?",
                options: [
                    "(-∞, 2)",
                    "(2, ∞)",
                    "(-∞, ∞)",
                    "(-2, 2)"
                ],
                answer: 1,
                explanation: "f'(x) = 2x - 4. The function is strictly increasing where f'(x) > 0, which gives x > 2."
            },
            {
                id: "math-aod-002",
                topic: "Decreasing Functions",
                difficulty: "Foundation",
                question: "On which interval is f(x) = -x² + 6x - 5 strictly decreasing?",
                options: [
                    "(-∞, 3)",
                    "(3, ∞)",
                    "(-∞, ∞)",
                    "(0, 3)"
                ],
                answer: 1,
                explanation: "f'(x) = -2x + 6. The function decreases when f'(x) < 0, giving x > 3."
            },
            {
                id: "math-aod-003",
                topic: "Slope of Tangent",
                difficulty: "Foundation",
                question: "Find the slope of the tangent to y = x³ - 2x at x = 2.",
                options: ["6", "8", "10", "12"],
                answer: 2,
                explanation: "dy/dx = 3x² - 2. At x = 2, the slope is 3(4) - 2 = 10."
            },
            {
                id: "math-aod-004",
                topic: "Stationary Points",
                difficulty: "Foundation",
                question: "Find the x-coordinate of the stationary point of f(x) = x² - 6x + 8.",
                options: ["2", "3", "4", "6"],
                answer: 1,
                explanation: "At a stationary point, f'(x) = 0. Since f'(x) = 2x - 6, we get x = 3."
            },
            {
                id: "math-aod-005",
                topic: "Local Maxima and Minima",
                difficulty: "Medium",
                question: "Find the minimum value of f(x) = x² - 4x + 7 for all real x.",
                options: ["2", "3", "4", "7"],
                answer: 1,
                explanation: "f'(x) = 2x - 4 = 0 gives x = 2. Since f''(x) = 2 > 0, this is a minimum. f(2) = 4 - 8 + 7 = 3."
            },
            {
                id: "math-aod-006",
                topic: "Equation of Tangent",
                difficulty: "Medium",
                question: "Find the tangent to y = x² at the point (2, 4).",
                options: [
                    "y = 2x",
                    "y = 4x - 4",
                    "y = 4x + 4",
                    "y = -4x + 12"
                ],
                answer: 1,
                explanation: "dy/dx = 2x, so the tangent slope at x = 2 is 4. Using y - 4 = 4(x - 2), we get y = 4x - 4."
            },
            {
                id: "math-aod-007",
                topic: "Equation of Normal",
                difficulty: "Medium",
                question: "Find the normal to y = x² at the point (1, 1).",
                options: [
                    "x + 2y - 3 = 0",
                    "2x + y - 3 = 0",
                    "x - 2y + 1 = 0",
                    "2x - y - 1 = 0"
                ],
                answer: 0,
                explanation: "The tangent slope is 2x = 2 at x = 1. The normal slope is -1/2. Using y - 1 = -(1/2)(x - 1) gives x + 2y - 3 = 0."
            },
            {
                id: "math-aod-008",
                topic: "Second Derivative Test",
                difficulty: "Hard",
                question: "For f(x) = x³ - 6x² + 9x + 2, determine the nature of the stationary point at x = 1.",
                options: [
                    "Local maximum",
                    "Local minimum",
                    "Point of inflection",
                    "Not a stationary point"
                ],
                answer: 0,
                explanation: "f'(x) = 3x² - 12x + 9, so f'(1) = 0. Also f''(x) = 6x - 12, giving f''(1) = -6 < 0. Therefore x = 1 is a local maximum."
            },
            {
                id: "math-aod-009",
                topic: "Optimization",
                difficulty: "Hard",
                question: "A rectangle has perimeter 40 units. What is its maximum possible area?",
                options: [
                    "80 square units",
                    "90 square units",
                    "100 square units",
                    "120 square units"
                ],
                answer: 2,
                explanation: "If the sides are x and y, then x + y = 20. Area A = x(20 - x). Differentiating gives A' = 20 - 2x = 0, so x = 10 and y = 10. The maximum area is 100."
            }
        ],

        test: [
            {
                id: "math-aodt-001",
                topic: "Rate of Change",
                difficulty: "Foundation",
                question: "The radius of a circle increases at 2 cm/s. Find the rate of change of its area when the radius is 5 cm.",
                options: [
                    "10π cm²/s",
                    "20π cm²/s",
                    "25π cm²/s",
                    "50π cm²/s"
                ],
                answer: 1,
                explanation: "Area A = πr². Differentiating with respect to time gives dA/dt = 2πr(dr/dt). At r = 5 and dr/dt = 2, dA/dt = 20π cm²/s."
            },
            {
                id: "math-aodt-002",
                topic: "Increasing and Decreasing Functions",
                difficulty: "Medium",
                question: "For f(x) = x³ - 3x, on which interval is the function strictly decreasing?",
                options: [
                    "(-∞, -1)",
                    "(-1, 1)",
                    "(1, ∞)",
                    "(-∞, ∞)"
                ],
                answer: 1,
                explanation: "f'(x) = 3x² - 3 = 3(x² - 1). The derivative is negative when -1 < x < 1, so the function is strictly decreasing there."
            },
            {
                id: "math-aodt-003",
                topic: "Absolute Maximum and Minimum",
                difficulty: "Medium",
                question: "Find the maximum value of f(x) = x² - 4x + 5 on the closed interval [0, 3].",
                options: ["1", "2", "5", "6"],
                answer: 2,
                explanation: "Check endpoints and stationary points. f'(x) = 2x - 4 = 0 at x = 2. Values are f(0) = 5, f(2) = 1 and f(3) = 2. The maximum is 5."
            },
            {
                id: "math-aodt-004",
                topic: "Tangent Parallel to a Line",
                difficulty: "Medium",
                question: "At what x-coordinate is the tangent to y = x² + 3x parallel to the line y = 7x + 2?",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The given line has slope 7. For the curve, dy/dx = 2x + 3. Setting 2x + 3 = 7 gives x = 2."
            },
            {
                id: "math-aodt-005",
                topic: "Optimization",
                difficulty: "Hard",
                question: "Find the maximum value of f(x) = x(6 - x) for 0 ≤ x ≤ 6.",
                options: ["6", "8", "9", "12"],
                answer: 2,
                explanation: "f(x) = 6x - x². Setting f'(x) = 6 - 2x = 0 gives x = 3. Since f''(x) = -2 < 0 and the endpoint values are zero, the maximum is f(3) = 9."
            },
            {
                id: "math-aodt-006",
                topic: "Local Extrema",
                difficulty: "Hard",
                question: "For f(x) = x³ - 3x² - 9x + 5, find the x-coordinates of the local maximum and local minimum, respectively.",
                options: [
                    "Maximum at x = 3; minimum at x = -1",
                    "Maximum at x = -1; minimum at x = 3",
                    "Maximum at x = 1; minimum at x = -3",
                    "Maximum at x = -3; minimum at x = 1"
                ],
                answer: 1,
                explanation: "f'(x) = 3x² - 6x - 9 = 3(x - 3)(x + 1), so stationary points are x = -1 and x = 3. Since f''(x) = 6x - 6, f''(-1) = -12 < 0 gives a local maximum, while f''(3) = 12 > 0 gives a local minimum."
            }

        ]
    },

    "Indefinite Integration": {
        practice: [
            {
                id: "math-int-001",
                topic: "Power Rule of Integration",
                difficulty: "Foundation",
                question: "Evaluate ∫ x⁴ dx.",
                options: [
                    "4x³ + C",
                    "x⁵/5 + C",
                    "5x⁵ + C",
                    "x⁴/4 + C"
                ],
                answer: 1,
                explanation: "Using ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C for n ≠ -1, we get ∫ x⁴ dx = x⁵/5 + C."
            },
            {
                id: "math-int-002",
                topic: "Integration of Polynomials",
                difficulty: "Foundation",
                question: "Evaluate ∫ (6x² - 4x + 3) dx.",
                options: [
                    "2x³ - 2x² + 3x + C",
                    "18x - 4 + C",
                    "6x³ - 4x² + 3x + C",
                    "3x³ - 2x² + 3x + C"
                ],
                answer: 0,
                explanation: "Integrate each term separately: ∫6x² dx = 2x³, ∫(-4x) dx = -2x², and ∫3 dx = 3x. Add C."
            },
            {
                id: "math-int-003",
                topic: "Standard Trigonometric Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ cos(x) dx.",
                options: [
                    "-sin(x) + C",
                    "sin(x) + C",
                    "tan(x) + C",
                    "-cos(x) + C"
                ],
                answer: 1,
                explanation: "Since d/dx[sin(x)] = cos(x), the integral is sin(x) + C."
            },
            {
                id: "math-int-004",
                topic: "Logarithmic Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ (1/x) dx for x ≠ 0.",
                options: [
                    "x²/2 + C",
                    "1/x² + C",
                    "ln|x| + C",
                    "x ln|x| + C"
                ],
                answer: 2,
                explanation: "The standard integral ∫1/x dx = ln|x| + C, where x ≠ 0."
            },
            {
                id: "math-int-005",
                topic: "Integration by Substitution",
                difficulty: "Medium",
                question: "Evaluate ∫ 2x(x² + 1)⁴ dx.",
                options: [
                    "(x² + 1)⁵ + C",
                    "(x² + 1)⁵/5 + C",
                    "2(x² + 1)⁵ + C",
                    "(x² + 1)⁴/4 + C"
                ],
                answer: 1,
                explanation: "Let u = x² + 1, so du = 2x dx. The integral becomes ∫u⁴ du = u⁵/5 + C = (x² + 1)⁵/5 + C."
            },
            {
                id: "math-int-006",
                topic: "Exponential Integration",
                difficulty: "Medium",
                question: "Evaluate ∫ e^(3x) dx.",
                options: [
                    "3e^(3x) + C",
                    "e^(3x) + C",
                    "e^(3x)/3 + C",
                    "eˣ/3 + C"
                ],
                answer: 2,
                explanation: "Using ∫e^(ax) dx = e^(ax)/a + C for a ≠ 0, the answer is e^(3x)/3 + C."
            },
            {
                id: "math-int-007",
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
                explanation: "Using integration by parts with u = x and dv = eˣ dx: ∫xeˣ dx = xeˣ - ∫eˣ dx = eˣ(x - 1) + C."
            },
            {
                id: "math-int-008",
                topic: "Partial Fractions",
                difficulty: "Hard",
                question: "Evaluate ∫ [1/(x² - 1)] dx, where x ≠ ±1.",
                options: [
                    "ln|x² - 1| + C",
                    "(1/2)ln|(x - 1)/(x + 1)| + C",
                    "ln|(x - 1)/(x + 1)| + C",
                    "(1/2)ln|x² - 1| + C"
                ],
                answer: 1,
                explanation: "Decompose 1/(x²-1) = (1/2)/(x-1) - (1/2)/(x+1). Integrating gives (1/2)ln|x-1| - (1/2)ln|x+1| + C."
            },
            {
                id: "math-int-009",
                topic: "Trigonometric Identities",
                difficulty: "Hard",
                question: "Evaluate ∫ sin²(x) dx.",
                options: [
                    "x/2 - sin(2x)/4 + C",
                    "x/2 + sin(2x)/4 + C",
                    "-cos²(x)/2 + C",
                    "sin³(x)/3 + C"
                ],
                answer: 0,
                explanation: "Use sin²(x) = [1 - cos(2x)]/2. Integrating gives x/2 - sin(2x)/4 + C."
            }
        ],

        test: [
            {
                id: "math-intt-001",
                topic: "Standard Integrals",
                difficulty: "Foundation",
                question: "Evaluate ∫ sec²(x) dx.",
                options: [
                    "sec(x) + C",
                    "tan(x) + C",
                    "-cot(x) + C",
                    "sin(x) + C"
                ],
                answer: 1,
                explanation: "Since d/dx[tan(x)] = sec²(x), the integral is tan(x) + C."
            },
            {
                id: "math-intt-002",
                topic: "Integration by Substitution",
                difficulty: "Medium",
                question: "Evaluate ∫ [2x/(x² + 4)] dx.",
                options: [
                    "2ln(x² + 4) + C",
                    "ln(x² + 4) + C",
                    "1/(x² + 4) + C",
                    "x²/(x² + 4) + C"
                ],
                answer: 1,
                explanation: "Let u = x² + 4, so du = 2x dx. The integral becomes ∫du/u = ln(u) + C = ln(x² + 4) + C."
            },
            {
                id: "math-intt-003",
                topic: "Integration by Parts",
                difficulty: "Medium",
                question: "Evaluate ∫ x cos(x) dx.",
                options: [
                    "x sin(x) + cos(x) + C",
                    "x sin(x) - cos(x) + C",
                    "x cos(x) + sin(x) + C",
                    "-x sin(x) + cos(x) + C"
                ],
                answer: 0,
                explanation: "Using integration by parts with u = x and dv = cos(x) dx: ∫x cos(x) dx = x sin(x) - ∫sin(x) dx = x sin(x) + cos(x) + C."
            },
            {
                id: "math-intt-004",
                topic: "Inverse Trigonometric Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫ [1/(1 + x²)] dx.",
                options: [
                    "sin⁻¹(x) + C",
                    "tan⁻¹(x) + C",
                    "ln|x| + C",
                    "1/(1 + x) + C"
                ],
                answer: 1,
                explanation: "The standard integral ∫1/(1+x²) dx = tan⁻¹(x) + C."
            },
            {
                id: "math-intt-005",
                topic: "Integration by Parts",
                difficulty: "Hard",
                question: "Evaluate ∫ ln(x) dx for x > 0.",
                options: [
                    "x ln(x) + C",
                    "ln(x)/x + C",
                    "x ln(x) - x + C",
                    "x² ln(x)/2 + C"
                ],
                answer: 2,
                explanation: "Using integration by parts with u = ln(x) and dv = dx gives ∫ln(x) dx = x ln(x) - ∫1 dx = x ln(x) - x + C."
            },
            {
                id: "math-intt-006",
                topic: "Advanced Trigonometric Integration",
                difficulty: "Hard",
                question: "Evaluate ∫ [1/(sin(x)cos(x))] dx on an interval where sin(x)cos(x) ≠ 0.",
                options: [
                    "ln|tan(x)| + C",
                    "tan(x) + C",
                    "ln|sin(x)| + C",
                    "-ln|cos(x)| + C"
                ],
                answer: 0,
                explanation: "Differentiate ln|tan(x)|: sec²(x)/tan(x) = 1/[sin(x)cos(x)]. Therefore the integral is ln|tan(x)| + C."
            }

        ]
    },

    "Definite Integration": {
        practice: [
            {
                id: "math-di-001",
                topic: "Fundamental Theorem of Calculus",
                difficulty: "Foundation",
                question: "Evaluate ∫₀² x² dx.",
                options: ["4/3", "2", "8/3", "4"],
                answer: 2,
                explanation: "The antiderivative of x² is x³/3. Evaluating from 0 to 2 gives (2³/3) - 0 = 8/3."
            },
            {
                id: "math-di-002",
                topic: "Integration of Polynomials",
                difficulty: "Foundation",
                question: "Evaluate ∫₁³ 2x dx.",
                options: ["4", "6", "8", "9"],
                answer: 2,
                explanation: "The antiderivative of 2x is x². Evaluating from 1 to 3 gives 3² - 1² = 9 - 1 = 8."
            },
            {
                id: "math-di-003",
                topic: "Reversal of Limits",
                difficulty: "Foundation",
                question: "If ∫₂⁵ f(x) dx = 7, find ∫₅² f(x) dx.",
                options: ["7", "-7", "0", "14"],
                answer: 1,
                explanation: "Reversing the limits changes the sign: ∫₅² f(x) dx = -∫₂⁵ f(x) dx = -7."
            },
            {
                id: "math-di-004",
                topic: "Additivity of Definite Integrals",
                difficulty: "Foundation",
                question: "If ∫₀² f(x) dx = 3 and ∫₂⁵ f(x) dx = 8, find ∫₀⁵ f(x) dx.",
                options: ["5", "8", "11", "24"],
                answer: 2,
                explanation: "Using ∫ₐᶜ f(x) dx = ∫ₐᵇ f(x) dx + ∫ᵇᶜ f(x) dx, we get 3 + 8 = 11."
            },
            {
                id: "math-di-005",
                topic: "Trigonometric Definite Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫₀^(π/2) sin(x) dx.",
                options: ["0", "1", "2", "π/2"],
                answer: 1,
                explanation: "The antiderivative of sin(x) is -cos(x). Evaluating from 0 to π/2 gives -cos(π/2) + cos(0) = 1."
            },
            {
                id: "math-di-006",
                topic: "Symmetry of Odd Functions",
                difficulty: "Medium",
                question: "Evaluate ∫₋₃³ x⁵ dx.",
                options: ["-243", "0", "243", "486"],
                answer: 1,
                explanation: "The function x⁵ is odd. The integral of an odd function over a symmetric interval [-a,a] is zero."
            },
            {
                id: "math-di-007",
                topic: "Symmetry of Even Functions",
                difficulty: "Medium",
                question: "Evaluate ∫₋₂² x² dx.",
                options: ["8/3", "16/3", "4", "8"],
                answer: 1,
                explanation: "Since x² is even, ∫₋₂² x² dx = 2∫₀² x² dx = 2(8/3) = 16/3."
            },
            {
                id: "math-di-008",
                topic: "Integration by Substitution",
                difficulty: "Hard",
                question: "Evaluate ∫₀¹ 2x/(1 + x²) dx.",
                options: ["1", "ln(2)", "2ln(2)", "1/2"],
                answer: 1,
                explanation: "Let u = 1 + x², so du = 2x dx. The limits become u = 1 and u = 2. Thus the integral is ∫₁² du/u = ln(2)."
            },
            {
                id: "math-di-009",
                topic: "Properties of Definite Integrals",
                difficulty: "Hard",
                question: "Evaluate ∫₀^π x sin(x) dx.",
                options: ["0", "1", "π/2", "π"],
                answer: 3,
                explanation: "Using integration by parts, ∫x sin(x) dx = -x cos(x) + sin(x). Evaluating from 0 to π gives π."
            }
        ],

        test: [
            {
                id: "math-dit-001",
                topic: "Fundamental Theorem of Calculus",
                difficulty: "Foundation",
                question: "Evaluate ∫₀³ (2x + 1) dx.",
                options: ["9", "10", "12", "15"],
                answer: 2,
                explanation: "An antiderivative is x² + x. Evaluating from 0 to 3 gives 9 + 3 = 12."
            },
            {
                id: "math-dit-002",
                topic: "Trigonometric Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫₀^(π/2) cos²(x) dx.",
                options: ["π/8", "π/4", "π/2", "1"],
                answer: 1,
                explanation: "Use cos²(x) = [1 + cos(2x)]/2. Integrating from 0 to π/2 gives [x/2 + sin(2x)/4]₀^(π/2) = π/4."
            },
            {
                id: "math-dit-003",
                topic: "Definite Integral Properties",
                difficulty: "Medium",
                question: "Evaluate ∫₀¹ [x² + (1 - x)²] dx.",
                options: ["1/3", "1/2", "2/3", "1"],
                answer: 2,
                explanation: "By substituting u = 1 - x, ∫₀¹ (1-x)² dx = ∫₀¹ x² dx = 1/3. The total is 2/3."
            },
            {
                id: "math-dit-004",
                topic: "Exponential Definite Integrals",
                difficulty: "Medium",
                question: "Evaluate ∫₀^(ln 2) eˣ dx.",
                options: ["1", "2", "ln(2)", "e - 1"],
                answer: 0,
                explanation: "The antiderivative of eˣ is eˣ. Evaluating gives e^(ln 2) - e⁰ = 2 - 1 = 1."
            },
            {
                id: "math-dit-005",
                topic: "Symmetry and Substitution",
                difficulty: "Hard",
                question: "Evaluate ∫₀^(π/2) sin(x)/[sin(x) + cos(x)] dx.",
                options: ["π/8", "π/4", "π/2", "1"],
                answer: 1,
                explanation: "Let I be the integral. Substituting x = π/2 - t gives I = ∫₀^(π/2) cos(t)/[sin(t)+cos(t)] dt. Adding the two forms gives 2I = ∫₀^(π/2) 1 dt = π/2. Hence I = π/4."
            },
            {
                id: "math-dit-006",
                topic: "Integration by Parts",
                difficulty: "Hard",
                question: "Evaluate ∫₀¹ x eˣ dx.",
                options: ["1", "e - 1", "e", "2"],
                answer: 0,
                explanation: "Using integration by parts, ∫x eˣ dx = eˣ(x - 1). Evaluating from 0 to 1 gives 0 - (-1) = 1."
            }

        ]
    },

    "Area Under Curves": {
        practice: [
            {
                id: "math-auc-001",
                topic: "Area Under a Curve",
                difficulty: "Foundation",
                question: "Find the area bounded by y = x, the x-axis, x = 0 and x = 2.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Area = ∫₀² x dx = [x²/2]₀² = 4/2 = 2 square units."
            },
            {
                id: "math-auc-002",
                topic: "Area Under a Parabola",
                difficulty: "Foundation",
                question: "Find the area bounded by y = x², the x-axis, x = 0 and x = 3.",
                options: ["3", "6", "9", "12"],
                answer: 2,
                explanation: "Area = ∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9 square units."
            },
            {
                id: "math-auc-003",
                topic: "Area Under a Straight Line",
                difficulty: "Foundation",
                question: "Find the area enclosed by y = 4 - x and the coordinate axes in the first quadrant.",
                options: ["4", "6", "8", "16"],
                answer: 2,
                explanation: "The line intersects the axes at (4,0) and (0,4). The enclosed triangle has area (1/2) × 4 × 4 = 8 square units."
            },
            {
                id: "math-auc-004",
                topic: "Area Using Integration",
                difficulty: "Foundation",
                question: "Find the area between y = 2x and the x-axis from x = 1 to x = 3.",
                options: ["4", "6", "8", "10"],
                answer: 2,
                explanation: "Area = ∫₁³ 2x dx = [x²]₁³ = 9 - 1 = 8 square units."
            },
            {
                id: "math-auc-005",
                topic: "Area Below the X-Axis",
                difficulty: "Medium",
                question: "Find the area between y = -x and the x-axis from x = 0 to x = 2.",
                options: ["-2", "1", "2", "4"],
                answer: 2,
                explanation: "Area is nonnegative. Since y = -x lies below the x-axis, area = ∫₀² |-x| dx = ∫₀² x dx = 2."
            },
            {
                id: "math-auc-006",
                topic: "Area Between Two Curves",
                difficulty: "Medium",
                question: "Find the area enclosed between y = x and y = x².",
                options: ["1/3", "1/6", "1/2", "2/3"],
                answer: 1,
                explanation: "The curves intersect where x = x², giving x = 0 and x = 1. On [0,1], x ≥ x². Area = ∫₀¹ (x - x²) dx = 1/2 - 1/3 = 1/6."
            },
            {
                id: "math-auc-007",
                topic: "Area Using Symmetry",
                difficulty: "Medium",
                question: "Find the area bounded by y = 4 - x² and the x-axis.",
                options: ["16/3", "32/3", "8", "12"],
                answer: 1,
                explanation: "The curve meets the x-axis at x = -2 and x = 2. By symmetry, area = 2∫₀² (4 - x²) dx = 2[4x - x³/3]₀² = 32/3."
            },
            {
                id: "math-auc-008",
                topic: "Area of a Circle",
                difficulty: "Hard",
                question: "Find the area enclosed by x² + y² = 16.",
                options: ["4π", "8π", "16π", "32π"],
                answer: 2,
                explanation: "The equation represents a circle of radius 4. Its area is πr² = 16π square units."
            },
            {
                id: "math-auc-009",
                topic: "Area Between Parabolas",
                difficulty: "Hard",
                question: "Find the area enclosed by y = x² and y = 2x - x².",
                options: ["1/6", "1/3", "2/3", "1"],
                answer: 1,
                explanation: "Set x² = 2x - x² to obtain x = 0 and x = 1. The upper curve is 2x - x². Area = ∫₀¹ [(2x - x²) - x²] dx = ∫₀¹ (2x - 2x²) dx = 1 - 2/3 = 1/3."
            }
        ],

        test: [
            {
                id: "math-auct-001",
                topic: "Area Under a Curve",
                difficulty: "Foundation",
                question: "Find the area bounded by y = x³, the x-axis, x = 0 and x = 2.",
                options: ["2", "4", "6", "8"],
                answer: 1,
                explanation: "Area = ∫₀² x³ dx = [x⁴/4]₀² = 16/4 = 4 square units."
            },
            {
                id: "math-auct-002",
                topic: "Area Between Curves",
                difficulty: "Medium",
                question: "Find the area enclosed by y = x² and y = 4.",
                options: ["16/3", "32/3", "8", "12"],
                answer: 1,
                explanation: "The curves intersect at x = ±2. Area = ∫₋₂² (4 - x²) dx = 2∫₀² (4 - x²) dx = 32/3."
            },
            {
                id: "math-auct-003",
                topic: "Area Using Trigonometric Integration",
                difficulty: "Medium",
                question: "Find the area under y = sin(x) from x = 0 to x = π.",
                options: ["1", "2", "π", "π/2"],
                answer: 1,
                explanation: "Since sin(x) ≥ 0 on [0,π], area = ∫₀^π sin(x) dx = [-cos(x)]₀^π = 2."
            },
            {
                id: "math-auct-004",
                topic: "Area Between a Line and Parabola",
                difficulty: "Medium",
                question: "Find the area enclosed between y = x² and y = 2x.",
                options: ["2/3", "4/3", "2", "8/3"],
                answer: 1,
                explanation: "The curves intersect at x = 0 and x = 2. Area = ∫₀² (2x - x²) dx = [x² - x³/3]₀² = 4 - 8/3 = 4/3."
            },
            {
                id: "math-auct-005",
                topic: "Area with Absolute Values",
                difficulty: "Hard",
                question: "Find the area between y = x² - 1 and the x-axis from x = -2 to x = 2.",
                options: ["4", "8/3", "16/3", "20/3"],
                answer: 0,
                explanation: "The curve crosses the x-axis at x = ±1. By symmetry, area = 2[∫₀¹ (1 - x²) dx + ∫₁² (x² - 1) dx] = 2[2/3 + 4/3] = 4."
            },
            {
                id: "math-auct-006",
                topic: "Area Enclosed by Two Curves",
                difficulty: "Hard",
                question: "Find the area enclosed between y = x² - 2x and y = 2x - x².",
                options: ["4/3", "2", "8/3", "4"],
                answer: 2,
                explanation: "The curves intersect where x² - 2x = 2x - x², giving x = 0 and x = 2. On [0,2], the upper curve is 2x - x². Area = ∫₀² [(2x - x²) - (x² - 2x)] dx = ∫₀² (4x - 2x²) dx = 8/3."
            }

        ]
    },

    "Differential Equations": {
        practice: [
            {
                id: "math-de-001",
                topic: "Order of Differential Equations",
                difficulty: "Foundation",
                question: "Find the order of the differential equation d³y/dx³ + 2(d²y/dx²) + dy/dx + y = 0.",
                options: ["1", "2", "3", "4"],
                answer: 2,
                explanation: "The order of a differential equation is the order of its highest derivative. Here the highest derivative is d³y/dx³, so the order is 3."
            },
            {
                id: "math-de-002",
                topic: "Degree of Differential Equations",
                difficulty: "Foundation",
                question: "Find the degree of (d²y/dx²)³ + (dy/dx)² + y = 0.",
                options: ["1", "2", "3", "Not defined"],
                answer: 2,
                explanation: "The equation is polynomial in its derivatives. The highest-order derivative is d²y/dx², raised to the power 3. Therefore, the degree is 3."
            },
            {
                id: "math-de-003",
                topic: "General Solution",
                difficulty: "Foundation",
                question: "Find the general solution of dy/dx = 4x³.",
                options: [
                    "y = 12x² + C",
                    "y = x⁴ + C",
                    "y = 4x⁴ + C",
                    "y = x³ + C"
                ],
                answer: 1,
                explanation: "Integrating both sides with respect to x gives y = ∫4x³ dx = x⁴ + C."
            },
            {
                id: "math-de-004",
                topic: "Separation of Variables",
                difficulty: "Foundation",
                question: "Find the general solution of dy/dx = 2xy.",
                options: [
                    "y = Ce^(x²)",
                    "y = Ce^(2x)",
                    "y = x² + C",
                    "y = Cx²"
                ],
                answer: 0,
                explanation: "For y ≠ 0, separate variables: dy/y = 2x dx. Integrating gives ln|y| = x² + C₁, so y = Ce^(x²). This family also includes y = 0 when C = 0."
            },
            {
                id: "math-de-005",
                topic: "Initial Value Problems",
                difficulty: "Medium",
                question: "If dy/dx = 3x² and y(1) = 5, find y as a function of x.",
                options: [
                    "y = x³ + 4",
                    "y = x³ + 5",
                    "y = 3x³ + 2",
                    "y = x² + 4"
                ],
                answer: 0,
                explanation: "Integrating gives y = x³ + C. Using y(1) = 5 gives 1 + C = 5, so C = 4. Therefore y = x³ + 4."
            },
            {
                id: "math-de-006",
                topic: "Separable Differential Equations",
                difficulty: "Medium",
                question: "Solve dy/dx = x/y for y ≠ 0.",
                options: [
                    "y² = x² + C",
                    "y = x + C",
                    "y² = 2x + C",
                    "y = x² + C"
                ],
                answer: 0,
                explanation: "Separate variables: y dy = x dx. Integrating gives y²/2 = x²/2 + C₁. Multiplying by 2 and renaming the constant gives y² = x² + C."
            },
            {
                id: "math-de-007",
                topic: "First-Order Linear Equations",
                difficulty: "Medium",
                question: "Find the integrating factor of dy/dx + 2y = eˣ.",
                options: [
                    "eˣ",
                    "e^(2x)",
                    "e^(-2x)",
                    "2eˣ"
                ],
                answer: 1,
                explanation: "For dy/dx + P(x)y = Q(x), the integrating factor is e^[∫P(x)dx]. Here P(x) = 2, so the integrating factor is e^(2x)."
            },
            {
                id: "math-de-008",
                topic: "Formation of Differential Equations",
                difficulty: "Hard",
                question: "Eliminate the arbitrary constants A and B from y = Ax + B.",
                options: [
                    "dy/dx = 0",
                    "d²y/dx² = 0",
                    "d²y/dx² = 1",
                    "dy/dx = y"
                ],
                answer: 1,
                explanation: "Differentiate y = Ax + B once to get dy/dx = A. Differentiating again gives d²y/dx² = 0, eliminating both arbitrary constants."
            },
            {
                id: "math-de-009",
                topic: "Linear Differential Equations",
                difficulty: "Hard",
                question: "Find the general solution of dy/dx + y = eˣ.",
                options: [
                    "y = eˣ + Ce^(-x)",
                    "y = eˣ/2 + Ce^(-x)",
                    "y = e^(-x)/2 + Ceˣ",
                    "y = eˣ/2 + C"
                ],
                answer: 1,
                explanation: "The integrating factor is eˣ. Multiplying through gives d(yeˣ)/dx = e^(2x). Integrating: yeˣ = e^(2x)/2 + C. Thus y = eˣ/2 + Ce^(-x)."
            }
        ],

        test: [
            {
                id: "math-det-001",
                topic: "Order and Degree",
                difficulty: "Foundation",
                question: "Find the order and degree of (d²y/dx²)² + (dy/dx)³ = 0.",
                options: [
                    "Order 2, degree 2",
                    "Order 3, degree 2",
                    "Order 2, degree 3",
                    "Order 3, degree 3"
                ],
                answer: 0,
                explanation: "The highest-order derivative is d²y/dx², so the order is 2. Its power is 2, so the degree is also 2."
            },
            {
                id: "math-det-002",
                topic: "Particular Solution",
                difficulty: "Medium",
                question: "Given dy/dx = 2x and y(0) = 3, find y(2).",
                options: ["4", "5", "7", "9"],
                answer: 2,
                explanation: "Integrating gives y = x² + C. Since y(0) = 3, C = 3. Therefore y(2) = 4 + 3 = 7."
            },
            {
                id: "math-det-003",
                topic: "Separation of Variables",
                difficulty: "Medium",
                question: "Find the general solution of dy/dx = y/x for x > 0.",
                options: [
                    "y = Cx",
                    "y = Ceˣ",
                    "y = C/x",
                    "y = x² + C"
                ],
                answer: 0,
                explanation: "For y ≠ 0, separate variables: dy/y = dx/x. Integrating gives ln|y| = ln(x) + C₁, hence y = Cx. The solution y = 0 is included when C = 0."
            },
            {
                id: "math-det-004",
                topic: "Integrating Factor",
                difficulty: "Medium",
                question: "Find the integrating factor of dy/dx + (3/x)y = x² for x > 0.",
                options: [
                    "x",
                    "x²",
                    "x³",
                    "e^(3x)"
                ],
                answer: 2,
                explanation: "Here P(x) = 3/x. The integrating factor is e^[∫(3/x)dx] = e^[3ln(x)] = x³, since x > 0."
            },
            {
                id: "math-det-005",
                topic: "Formation of Differential Equations",
                difficulty: "Hard",
                question: "Find the differential equation obtained by eliminating the arbitrary constant C from y = Ce^(2x).",
                options: [
                    "dy/dx = y",
                    "dy/dx = 2y",
                    "dy/dx = 2x",
                    "d²y/dx² = 0"
                ],
                answer: 1,
                explanation: "Differentiate y = Ce^(2x): dy/dx = 2Ce^(2x). Since Ce^(2x) = y, the required equation is dy/dx = 2y."
            },
            {
                id: "math-det-006",
                topic: "Initial Value Problems",
                difficulty: "Hard",
                question: "Solve dy/dx = x(1 + y²) with y(0) = 0. Which expression gives y near x = 0?",
                options: [
                    "y = tan(x²/2)",
                    "y = tan(x²)",
                    "y = e^(x²/2)",
                    "y = x²/2"
                ],
                answer: 0,
                explanation: "Separate variables: dy/(1+y²) = x dx. Integrating gives tan⁻¹(y) = x²/2 + C. Since y(0) = 0, C = 0. Therefore y = tan(x²/2), valid on the interval around 0 before the first tangent singularity."
            }

        ]
    },

    "Trigonometric Ratios and Identities": {
        practice: [
            {
                id: "math-tri-001",
                topic: "Standard Trigonometric Ratios",
                difficulty: "Foundation",
                question: "Find the value of sin(30°) + cos(60°).",
                options: ["0", "1/2", "1", "√3"],
                answer: 2,
                explanation: "sin(30°) = 1/2 and cos(60°) = 1/2. Their sum is 1."
            },
            {
                id: "math-tri-002",
                topic: "Fundamental Identities",
                difficulty: "Foundation",
                question: "Simplify 1 - sin²(θ).",
                options: [
                    "sin²(θ)",
                    "cos²(θ)",
                    "tan²(θ)",
                    "sec²(θ)"
                ],
                answer: 1,
                explanation: "Using sin²(θ) + cos²(θ) = 1, we obtain 1 - sin²(θ) = cos²(θ)."
            },
            {
                id: "math-tri-003",
                topic: "Trigonometric Identities",
                difficulty: "Foundation",
                question: "Simplify 1 + tan²(θ), where tan(θ) is defined.",
                options: [
                    "cosec²(θ)",
                    "cot²(θ)",
                    "sec²(θ)",
                    "cos²(θ)"
                ],
                answer: 2,
                explanation: "The fundamental identity is 1 + tan²(θ) = sec²(θ)."
            },
            {
                id: "math-tri-004",
                topic: "Trigonometric Ratios",
                difficulty: "Foundation",
                question: "If sin(θ) = 3/5 and θ is acute, find cos(θ).",
                options: ["3/4", "4/5", "5/4", "2/5"],
                answer: 1,
                explanation: "Using sin²(θ) + cos²(θ) = 1, cos²(θ) = 1 - 9/25 = 16/25. Since θ is acute, cos(θ) = 4/5."
            },
            {
                id: "math-tri-005",
                topic: "Compound Angle Formulae",
                difficulty: "Medium",
                question: "Find the value of sin(75°).",
                options: [
                    "(√6 - √2)/4",
                    "(√6 + √2)/4",
                    "√3/2",
                    "1/2"
                ],
                answer: 1,
                explanation: "sin(75°) = sin(45° + 30°) = sin(45°)cos(30°) + cos(45°)sin(30°) = (√6 + √2)/4."
            },
            {
                id: "math-tri-006",
                topic: "Double Angle Formulae",
                difficulty: "Medium",
                question: "If sin(θ) = 3/5 and cos(θ) = 4/5, find sin(2θ).",
                options: ["7/25", "12/25", "24/25", "1"],
                answer: 2,
                explanation: "Using sin(2θ) = 2sin(θ)cos(θ), we get 2 × (3/5) × (4/5) = 24/25."
            },
            {
                id: "math-tri-007",
                topic: "Trigonometric Simplification",
                difficulty: "Medium",
                question: "Simplify (1 - cos(2θ))/2.",
                options: [
                    "cos²(θ)",
                    "sin²(θ)",
                    "tan²(θ)",
                    "sin(2θ)"
                ],
                answer: 1,
                explanation: "Using cos(2θ) = 1 - 2sin²(θ), we get (1 - cos(2θ))/2 = sin²(θ)."
            },
            {
                id: "math-tri-008",
                topic: "Triple Angle Formulae",
                difficulty: "Hard",
                question: "If sin(θ) = 1/2, find the value of 3sin(θ) - 4sin³(θ).",
                options: ["0", "1/2", "√3/2", "1"],
                answer: 3,
                explanation: "Using sin(3θ) = 3sin(θ) - 4sin³(θ), substitute sin(θ) = 1/2. The result is 3/2 - 4(1/8) = 1."
            },
            {
                id: "math-tri-009",
                topic: "Compound Angle Identities",
                difficulty: "Hard",
                question: "Simplify sin(A + B)sin(A - B).",
                options: [
                    "sin²(A) - sin²(B)",
                    "sin²(A) + sin²(B)",
                    "cos²(A) - cos²(B)",
                    "sin(2A)sin(2B)"
                ],
                answer: 0,
                explanation: "Using the product identity, sin(A+B)sin(A-B) = [cos(2B) - cos(2A)]/2 = sin²(A) - sin²(B)."
            }
        ],

        test: [
            {
                id: "math-trit-001",
                topic: "Standard Trigonometric Values",
                difficulty: "Foundation",
                question: "Evaluate tan(45°) + sin(90°).",
                options: ["0", "1", "2", "√2"],
                answer: 2,
                explanation: "tan(45°) = 1 and sin(90°) = 1, so the sum is 2."
            },
            {
                id: "math-trit-002",
                topic: "Compound Angles",
                difficulty: "Medium",
                question: "Evaluate cos(15°).",
                options: [
                    "(√6 - √2)/4",
                    "(√6 + √2)/4",
                    "√3/2",
                    "1/2"
                ],
                answer: 1,
                explanation: "cos(15°) = cos(45° - 30°) = cos(45°)cos(30°) + sin(45°)sin(30°) = (√6 + √2)/4."
            },
            {
                id: "math-trit-003",
                topic: "Double Angle Identities",
                difficulty: "Medium",
                question: "If tan(θ) = 2, find tan(2θ), assuming tan(2θ) is defined.",
                options: ["-4/3", "4/3", "-3/4", "4"],
                answer: 0,
                explanation: "tan(2θ) = 2tan(θ)/(1 - tan²(θ)). Substituting tan(θ) = 2 gives 4/(1 - 4) = -4/3."
            },
            {
                id: "math-trit-004",
                topic: "Trigonometric Transformations",
                difficulty: "Medium",
                question: "Simplify sin(3x) + sin(x).",
                options: [
                    "2sin(2x)cos(x)",
                    "2cos(2x)sin(x)",
                    "2sin(3x)cos(x)",
                    "2cos(3x)sin(x)"
                ],
                answer: 0,
                explanation: "Using sin(A) + sin(B) = 2sin((A+B)/2)cos((A-B)/2), we get sin(3x) + sin(x) = 2sin(2x)cos(x)."
            },
            {
                id: "math-trit-005",
                topic: "Trigonometric Simplification",
                difficulty: "Hard",
                question: "Simplify (1 + cos(2θ))/sin(2θ), where sin(2θ) ≠ 0.",
                options: [
                    "tan(θ)",
                    "cot(θ)",
                    "sec(θ)",
                    "cosec(θ)"
                ],
                answer: 1,
                explanation: "Using 1 + cos(2θ) = 2cos²(θ) and sin(2θ) = 2sin(θ)cos(θ), the expression becomes cos(θ)/sin(θ) = cot(θ)."
            },
            {
                id: "math-trit-006",
                topic: "JEE Trigonometric Identities",
                difficulty: "Hard",
                question: "If sin(θ) + cos(θ) = √(3/2), find sin(2θ).",
                options: ["1/4", "1/2", "√3/2", "1"],
                answer: 1,
                explanation: "Squaring both sides gives sin²(θ) + cos²(θ) + 2sin(θ)cos(θ) = 3/2. Since sin²(θ) + cos²(θ) = 1, we get 1 + sin(2θ) = 3/2. Therefore sin(2θ) = 1/2."
            }

        ]
    },

    "Trigonometric Equations": {
        practice: [
            {
                id: "math-te-001",
                topic: "Principal Solutions",
                difficulty: "Foundation",
                question: "Solve sin(x) = 1/2 for 0 ≤ x < 2π.",
                options: [
                    "π/6 and 5π/6",
                    "π/6 and 7π/6",
                    "π/3 and 2π/3",
                    "π/6 only"
                ],
                answer: 0,
                explanation: "sin(x) = 1/2 has reference angle π/6. Sine is positive in quadrants I and II, so x = π/6 or 5π/6."
            },
            {
                id: "math-te-002",
                topic: "Principal Solutions",
                difficulty: "Foundation",
                question: "Solve cos(x) = 0 for 0 ≤ x < 2π.",
                options: [
                    "0 and π",
                    "π/2 and 3π/2",
                    "π/4 and 5π/4",
                    "π/2 only"
                ],
                answer: 1,
                explanation: "Cosine is zero at odd multiples of π/2. In the given interval, the solutions are π/2 and 3π/2."
            },
            {
                id: "math-te-003",
                topic: "General Solutions",
                difficulty: "Foundation",
                question: "Find the general solution of tan(x) = 1.",
                options: [
                    "x = nπ",
                    "x = π/4 + nπ",
                    "x = π/4 + 2nπ",
                    "x = π/2 + nπ"
                ],
                answer: 1,
                explanation: "tan(π/4) = 1, and tangent has period π. Therefore x = π/4 + nπ, where n is any integer."
            },
            {
                id: "math-te-004",
                topic: "General Solutions",
                difficulty: "Foundation",
                question: "Find the general solution of sin(x) = 0.",
                options: [
                    "x = nπ",
                    "x = π/2 + nπ",
                    "x = π/4 + nπ",
                    "x = 2nπ only"
                ],
                answer: 0,
                explanation: "Sine is zero at every integer multiple of π. Hence x = nπ, where n is any integer."
            },
            {
                id: "math-te-005",
                topic: "Multiple-Angle Equations",
                difficulty: "Medium",
                question: "How many solutions does sin(2x) = 0 have in 0 ≤ x < 2π?",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "sin(2x) = 0 gives 2x = nπ, so x = nπ/2. In 0 ≤ x < 2π, n = 0, 1, 2, 3. There are four solutions."
            },
            {
                id: "math-te-006",
                topic: "Trigonometric Identities",
                difficulty: "Medium",
                question: "Solve 2sin²(x) - 1 = 0 for 0 ≤ x < 2π.",
                options: [
                    "π/4 and 3π/4 only",
                    "π/4, 3π/4, 5π/4 and 7π/4",
                    "π/2 and 3π/2",
                    "0 and π"
                ],
                answer: 1,
                explanation: "2sin²(x) - 1 = 0 gives sin²(x) = 1/2, so sin(x) = ±1/√2. The four solutions are π/4, 3π/4, 5π/4 and 7π/4."
            },
            {
                id: "math-te-007",
                topic: "Factorization Method",
                difficulty: "Medium",
                question: "Solve 2sin²(x) - 3sin(x) + 1 = 0 for 0 ≤ x < 2π.",
                options: [
                    "π/6, π/2 and 5π/6",
                    "π/6 and 5π/6 only",
                    "π/2 and 3π/2",
                    "π/3, π/2 and 2π/3"
                ],
                answer: 0,
                explanation: "Factor: (2sin(x) - 1)(sin(x) - 1) = 0. Thus sin(x) = 1/2 or 1. The solutions are π/6, 5π/6 and π/2."
            },
            {
                id: "math-te-008",
                topic: "Compound-Angle Equations",
                difficulty: "Hard",
                question: "Solve sin(x) + cos(x) = √2 for 0 ≤ x < 2π.",
                options: [
                    "π/4 only",
                    "π/4 and 5π/4",
                    "3π/4 only",
                    "π/2 only"
                ],
                answer: 0,
                explanation: "sin(x) + cos(x) = √2 sin(x + π/4). Therefore sin(x + π/4) = 1, giving x = π/4 + 2nπ. Only x = π/4 lies in the given interval."
            },
            {
                id: "math-te-009",
                topic: "Trigonometric Transformations",
                difficulty: "Hard",
                question: "How many distinct solutions does sin(3x) = sin(x) have in 0 ≤ x < 2π?",
                options: ["3", "4", "5", "6"],
                answer: 3,
                explanation: "sin(3x) - sin(x) = 2cos(2x)sin(x) = 0. Thus sin(x) = 0 gives x = 0, π, while cos(2x) = 0 gives x = π/4, 3π/4, 5π/4, 7π/4. There are six distinct solutions."
            }
        ],

        test: [
            {
                id: "math-tet-001",
                topic: "Principal Solutions",
                difficulty: "Foundation",
                question: "Solve cos(x) = -1/2 for 0 ≤ x < 2π.",
                options: [
                    "π/3 and 5π/3",
                    "2π/3 and 4π/3",
                    "π/6 and 5π/6",
                    "π/2 and 3π/2"
                ],
                answer: 1,
                explanation: "Cosine is negative in quadrants II and III. With reference angle π/3, the solutions are 2π/3 and 4π/3."
            },
            {
                id: "math-tet-002",
                topic: "General Solutions",
                difficulty: "Medium",
                question: "Find the general solution of cos(2x) = 1.",
                options: [
                    "x = nπ",
                    "x = 2nπ",
                    "x = π/2 + nπ",
                    "x = π/4 + nπ"
                ],
                answer: 0,
                explanation: "cos(2x) = 1 when 2x = 2nπ. Dividing by 2 gives x = nπ, where n is any integer."
            },
            {
                id: "math-tet-003",
                topic: "Trigonometric Identities",
                difficulty: "Medium",
                question: "Solve sin²(x) = cos²(x) for 0 ≤ x < 2π.",
                options: [
                    "π/4 and 5π/4 only",
                    "π/4, 3π/4, 5π/4 and 7π/4",
                    "0 and π",
                    "π/2 and 3π/2"
                ],
                answer: 1,
                explanation: "sin²(x) = cos²(x) implies cos(2x) = 0. Therefore x = π/4 + nπ/2. The four solutions in the interval are π/4, 3π/4, 5π/4 and 7π/4."
            },
            {
                id: "math-tet-004",
                topic: "Multiple-Angle Equations",
                difficulty: "Medium",
                question: "How many solutions does cos(3x) = 0 have in 0 ≤ x < 2π?",
                options: ["3", "4", "6", "8"],
                answer: 2,
                explanation: "cos(3x) = 0 gives 3x = π/2 + nπ, so x = π/6 + nπ/3. The allowed integers are n = 0, 1, 2, 3, 4, 5, giving six solutions."
            },
            {
                id: "math-tet-005",
                topic: "Compound-Angle Equations",
                difficulty: "Hard",
                question: "Solve sin(x) + cos(x) = 1 for 0 ≤ x < 2π.",
                options: [
                    "0 and π/2",
                    "π/4 and 5π/4",
                    "π/2 and π",
                    "0 and π"
                ],
                answer: 0,
                explanation: "Rewrite as √2 sin(x + π/4) = 1. Thus sin(x + π/4) = 1/√2. Solving gives x = 0 or π/2 in the specified interval."
            },
            {
                id: "math-tet-006",
                topic: "JEE Trigonometric Equations",
                difficulty: "Hard",
                question: "How many distinct solutions does sin(2x) = cos(x) have in 0 ≤ x < 2π?",
                options: ["2", "3", "4", "5"],
                answer: 2,
                explanation: "Use sin(2x) = 2sin(x)cos(x). Then cos(x)[2sin(x) - 1] = 0. From cos(x) = 0, x = π/2, 3π/2. From sin(x) = 1/2, x = π/6, 5π/6. There are four distinct solutions."
            }

        ]
    },

    "Inverse Trigonometric Functions": {
        practice: [
            {
                id: "math-itf-001",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find the principal value of sin⁻¹(1/2).",
                options: [
                    "π/6",
                    "5π/6",
                    "π/3",
                    "π/2"
                ],
                answer: 0,
                explanation: "The principal range of sin⁻¹(x) is [-π/2, π/2]. Since sin(π/6) = 1/2, sin⁻¹(1/2) = π/6."
            },
            {
                id: "math-itf-002",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Find the principal value of cos⁻¹(-1/2).",
                options: [
                    "π/3",
                    "2π/3",
                    "-π/3",
                    "4π/3"
                ],
                answer: 1,
                explanation: "The principal range of cos⁻¹(x) is [0, π]. Since cos(2π/3) = -1/2, the principal value is 2π/3."
            },
            {
                id: "math-itf-003",
                topic: "Domain of Inverse Functions",
                difficulty: "Foundation",
                question: "What is the domain of sin⁻¹(x) over the real numbers?",
                options: [
                    "(-∞, ∞)",
                    "[0, π]",
                    "[-1, 1]",
                    "[-π/2, π/2]"
                ],
                answer: 2,
                explanation: "The inverse sine function is real-valued only when its input lies between -1 and 1, inclusive."
            },
            {
                id: "math-itf-004",
                topic: "Range of Inverse Functions",
                difficulty: "Foundation",
                question: "What is the principal range of tan⁻¹(x)?",
                options: [
                    "[-π/2, π/2]",
                    "(-π/2, π/2)",
                    "[0, π]",
                    "(-π, π)"
                ],
                answer: 1,
                explanation: "The principal range of tan⁻¹(x) is (-π/2, π/2). The endpoints are excluded because tangent is undefined there."
            },
            {
                id: "math-itf-005",
                topic: "Inverse Trigonometric Identities",
                difficulty: "Medium",
                question: "Evaluate sin⁻¹(3/5) + cos⁻¹(3/5).",
                options: [
                    "0",
                    "π/4",
                    "π/2",
                    "π"
                ],
                answer: 2,
                explanation: "For -1 ≤ x ≤ 1, sin⁻¹(x) + cos⁻¹(x) = π/2. Therefore the sum is π/2."
            },
            {
                id: "math-itf-006",
                topic: "Composition of Functions",
                difficulty: "Medium",
                question: "Evaluate sin(sin⁻¹(4/5)).",
                options: [
                    "3/5",
                    "4/5",
                    "5/4",
                    "π/4"
                ],
                answer: 1,
                explanation: "For x in [-1,1], sin(sin⁻¹(x)) = x. Hence sin(sin⁻¹(4/5)) = 4/5."
            },
            {
                id: "math-itf-007",
                topic: "Principal Value Branches",
                difficulty: "Medium",
                question: "Evaluate sin⁻¹(sin(5π/6)).",
                options: [
                    "5π/6",
                    "π/6",
                    "-π/6",
                    "2π/3"
                ],
                answer: 1,
                explanation: "sin(5π/6) = 1/2. The principal value of sin⁻¹(1/2) is π/6, not 5π/6."
            },
            {
                id: "math-itf-008",
                topic: "Inverse Trigonometric Identities",
                difficulty: "Hard",
                question: "Evaluate tan⁻¹(1/2) + tan⁻¹(1/3).",
                options: [
                    "π/6",
                    "π/4",
                    "π/3",
                    "π/2"
                ],
                answer: 1,
                explanation: "Let A = tan⁻¹(1/2) and B = tan⁻¹(1/3). Then tan(A+B) = [(1/2)+(1/3)]/[1-(1/2)(1/3)] = 1. Since A and B are positive and A+B < π/2, their sum is π/4."
            },
            {
                id: "math-itf-009",
                topic: "Inverse Trigonometric Compositions",
                difficulty: "Hard",
                question: "Evaluate cos(2tan⁻¹(3/4)).",
                options: [
                    "7/25",
                    "-7/25",
                    "24/25",
                    "-24/25"
                ],
                answer: 0,
                explanation: "Let θ = tan⁻¹(3/4), so tan(θ) = 3/4. Using cos(2θ) = [1-tan²(θ)]/[1+tan²(θ)], we get (1-9/16)/(1+9/16) = 7/25."
            }
        ],

        test: [
            {
                id: "math-itft-001",
                topic: "Principal Values",
                difficulty: "Foundation",
                question: "Evaluate tan⁻¹(-1).",
                options: [
                    "π/4",
                    "-π/4",
                    "3π/4",
                    "-3π/4"
                ],
                answer: 1,
                explanation: "The principal range of tan⁻¹(x) is (-π/2, π/2). Since tan(-π/4) = -1, the principal value is -π/4."
            },
            {
                id: "math-itft-002",
                topic: "Inverse Trigonometric Identities",
                difficulty: "Medium",
                question: "Evaluate cos⁻¹(1/2) + cos⁻¹(-1/2).",
                options: [
                    "π/2",
                    "π",
                    "3π/2",
                    "2π"
                ],
                answer: 1,
                explanation: "cos⁻¹(1/2) = π/3 and cos⁻¹(-1/2) = 2π/3. Their sum is π."
            },
            {
                id: "math-itft-003",
                topic: "Principal Value Branches",
                difficulty: "Medium",
                question: "Evaluate cos⁻¹(cos(5π/3)).",
                options: [
                    "5π/3",
                    "π/3",
                    "2π/3",
                    "-π/3"
                ],
                answer: 1,
                explanation: "cos(5π/3) = 1/2. Since the principal range of cos⁻¹ is [0,π], cos⁻¹(1/2) = π/3."
            },
            {
                id: "math-itft-004",
                topic: "Trigonometric Compositions",
                difficulty: "Medium",
                question: "If θ = sin⁻¹(5/13), find cos(θ).",
                options: [
                    "5/12",
                    "12/13",
                    "-12/13",
                    "13/12"
                ],
                answer: 1,
                explanation: "Since θ = sin⁻¹(5/13), θ is in [-π/2,π/2], where cosine is nonnegative. Thus cos(θ) = √(1-25/169) = 12/13."
            },
            {
                id: "math-itft-005",
                topic: "Addition Formulae",
                difficulty: "Hard",
                question: "Evaluate tan⁻¹(1) + tan⁻¹(2) + tan⁻¹(3).",
                options: [
                    "π/2",
                    "3π/4",
                    "π",
                    "5π/4"
                ],
                answer: 2,
                explanation: "tan⁻¹(1) + tan⁻¹(2) = π - tan⁻¹(3), because both angles are positive and their sum lies in quadrant II with tangent -3. Adding tan⁻¹(3) gives π."
            },
            {
                id: "math-itft-006",
                topic: "JEE Inverse Trigonometric Problems",
                difficulty: "Hard",
                question: "Find the real domain of sin⁻¹(2x - 1).",
                options: [
                    "[-1, 1]",
                    "[0, 1]",
                    "[-1, 0]",
                    "[0, 2]"
                ],
                answer: 1,
                explanation: "For sin⁻¹(2x-1) to be real, -1 ≤ 2x-1 ≤ 1. Adding 1 gives 0 ≤ 2x ≤ 2. Dividing by 2 gives 0 ≤ x ≤ 1."
            }

        ]
    },

    "Properties of Triangles": {
        practice: [
            {
                id: "math-pot-001",
                topic: "Angle Sum Property",
                difficulty: "Foundation",
                question: "In triangle ABC, A = 50° and B = 60°. Find angle C.",
                options: ["60°", "70°", "80°", "90°"],
                answer: 1,
                explanation: "The interior angles of a triangle add to 180°. Therefore C = 180° - 50° - 60° = 70°."
            },
            {
                id: "math-pot-002",
                topic: "Sine Rule",
                difficulty: "Foundation",
                question: "In triangle ABC, a/sin(A) = 10 and sin(B) = 1/2. Find side b.",
                options: ["3", "5", "10", "20"],
                answer: 1,
                explanation: "By the sine rule, a/sin(A) = b/sin(B). Thus b = 10 × (1/2) = 5."
            },
            {
                id: "math-pot-003",
                topic: "Cosine Rule",
                difficulty: "Foundation",
                question: "Two sides of a triangle are 3 and 4 units, with an included angle of 90°. Find the third side.",
                options: ["4", "5", "6", "7"],
                answer: 1,
                explanation: "By the cosine rule, c² = 3² + 4² - 2(3)(4)cos(90°) = 25. Hence c = 5."
            },
            {
                id: "math-pot-004",
                topic: "Area of a Triangle",
                difficulty: "Foundation",
                question: "Find the area of a triangle with two sides 6 and 8 units and included angle 30°.",
                options: ["12", "18", "24", "48"],
                answer: 0,
                explanation: "Area = (1/2)ab sin(C) = (1/2)(6)(8)(1/2) = 12 square units."
            },
            {
                id: "math-pot-005",
                topic: "Heron's Formula",
                difficulty: "Medium",
                question: "Find the area of a triangle with sides 3, 4 and 5 units.",
                options: ["5", "6", "7", "12"],
                answer: 1,
                explanation: "The semiperimeter is s = (3+4+5)/2 = 6. By Heron's formula, area = √[6(6-3)(6-4)(6-5)] = √36 = 6."
            },
            {
                id: "math-pot-006",
                topic: "Circumradius",
                difficulty: "Medium",
                question: "In a triangle, side a = 10 and its opposite angle A = 30°. Find the circumradius R.",
                options: ["5", "10", "15", "20"],
                answer: 1,
                explanation: "By the extended sine rule, a/sin(A) = 2R. Thus R = 10/[2sin(30°)] = 10."
            },
            {
                id: "math-pot-007",
                topic: "Inradius",
                difficulty: "Medium",
                question: "A triangle has area 24 square units and semiperimeter 12 units. Find its inradius.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "Area Δ = rs, where r is the inradius and s is the semiperimeter. Hence r = Δ/s = 24/12 = 2."
            },
            {
                id: "math-pot-008",
                topic: "Cosine Rule Applications",
                difficulty: "Hard",
                question: "In triangle ABC, sides a = 5, b = 7 and c = 8. Find cos(C), where C is opposite side c.",
                options: ["1/7", "1/4", "2/7", "1/2"],
                answer: 0,
                explanation: "By the cosine rule, c² = a² + b² - 2ab cos(C). Thus cos(C) = (25+49-64)/(2×5×7) = 10/70 = 1/7."
            },
            {
                id: "math-pot-009",
                topic: "Triangle Area and Circumradius",
                difficulty: "Hard",
                question: "A triangle has sides 13, 14 and 15 units. Find its circumradius.",
                options: ["65/8", "65/16", "15/2", "13/4"],
                answer: 0,
                explanation: "The semiperimeter is 21. By Heron's formula, area = √[21×8×7×6] = 84. Using R = abc/(4Δ), we get R = (13×14×15)/(4×84) = 65/8."
            }
        ],

        test: [
            {
                id: "math-pott-001",
                topic: "Sine Rule",
                difficulty: "Foundation",
                question: "In triangle ABC, a = 6, A = 30° and B = 90°. Find side b.",
                options: ["6", "9", "12", "18"],
                answer: 2,
                explanation: "By the sine rule, b/sin(B) = a/sin(A). Therefore b = 6sin(90°)/sin(30°) = 12."
            },
            {
                id: "math-pott-002",
                topic: "Area of an Equilateral Triangle",
                difficulty: "Medium",
                question: "Find the area of an equilateral triangle with side length 4 units.",
                options: ["2√3", "4√3", "8√3", "16√3"],
                answer: 1,
                explanation: "Area of an equilateral triangle is (√3/4)a². Substituting a = 4 gives (√3/4)×16 = 4√3."
            },
            {
                id: "math-pott-003",
                topic: "Cosine Rule",
                difficulty: "Medium",
                question: "Two sides of a triangle are 5 and 7 units, with an included angle of 60°. Find the third side.",
                options: ["√29", "√39", "√49", "√59"],
                answer: 1,
                explanation: "By the cosine rule, c² = 5² + 7² - 2(5)(7)cos(60°) = 25 + 49 - 35 = 39. Hence c = √39."
            },
            {
                id: "math-pott-004",
                topic: "Inradius and Area",
                difficulty: "Medium",
                question: "A right triangle has legs 6 and 8 units and hypotenuse 10 units. Find its inradius.",
                options: ["1", "2", "3", "4"],
                answer: 1,
                explanation: "The area is (1/2)(6)(8) = 24 and the semiperimeter is (6+8+10)/2 = 12. Thus r = area/semiperimeter = 24/12 = 2."
            },
            {
                id: "math-pott-005",
                topic: "Circumradius and Inradius",
                difficulty: "Hard",
                question: "For an equilateral triangle of side 6 units, find the ratio of circumradius R to inradius r.",
                options: ["1:1", "2:1", "3:1", "4:1"],
                answer: 1,
                explanation: "For an equilateral triangle, R = a/√3 and r = a/(2√3). Hence R/r = 2, so R:r = 2:1."
            },
            {
                id: "math-pott-006",
                topic: "JEE Triangle Identities",
                difficulty: "Hard",
                question: "In triangle ABC, A = 60°, B = 45° and side a = 2√3. Find side b.",
                options: ["√2", "2", "2√2", "3"],
                answer: 2,
                explanation: "By the sine rule, b = a sin(B)/sin(A) = (2√3)(√2/2)/(√3/2) = 2√2."
            }

        ]
    },

    "Vectors": {
        practice: [
            {
                id: "math-vec-001",
                topic: "Magnitude of a Vector",
                difficulty: "Foundation",
                question: "Find the magnitude of vector a = 3i + 4j.",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "The magnitude is |a| = √(3² + 4²) = √25 = 5."
            },
            {
                id: "math-vec-002",
                topic: "Vector Addition",
                difficulty: "Foundation",
                question: "If a = 2i + 3j and b = 4i - j, find a + b.",
                options: [
                    "6i + 2j",
                    "6i + 4j",
                    "-2i + 4j",
                    "2i + 2j"
                ],
                answer: 0,
                explanation: "Add corresponding components: a + b = (2 + 4)i + (3 - 1)j = 6i + 2j."
            },
            {
                id: "math-vec-003",
                topic: "Unit Vectors",
                difficulty: "Foundation",
                question: "Find the unit vector in the direction of a = 6i + 8j.",
                options: [
                    "6i + 8j",
                    "(3/5)i + (4/5)j",
                    "(4/5)i + (3/5)j",
                    "(1/6)i + (1/8)j"
                ],
                answer: 1,
                explanation: "The magnitude of a is √(36 + 64) = 10. The unit vector is a/|a| = (6/10)i + (8/10)j = (3/5)i + (4/5)j."
            },
            {
                id: "math-vec-004",
                topic: "Dot Product",
                difficulty: "Foundation",
                question: "Find the dot product of a = 2i + 3j and b = i + 4j.",
                options: ["10", "12", "14", "16"],
                answer: 2,
                explanation: "a · b = (2)(1) + (3)(4) = 2 + 12 = 14."
            },
            {
                id: "math-vec-005",
                topic: "Perpendicular Vectors",
                difficulty: "Medium",
                question: "If a = 2i + 3j and b = 3i + kj are perpendicular, find k.",
                options: ["-3", "-2", "2", "3"],
                answer: 1,
                explanation: "Perpendicular vectors have zero dot product. Thus (2)(3) + (3)(k) = 0, giving 6 + 3k = 0 and k = -2."
            },
            {
                id: "math-vec-006",
                topic: "Angle Between Vectors",
                difficulty: "Medium",
                question: "Find the angle between a = i + j and b = i - j.",
                options: ["0°", "45°", "90°", "180°"],
                answer: 2,
                explanation: "a · b = (1)(1) + (1)(-1) = 0. Since both vectors are nonzero and their dot product is zero, the angle between them is 90°."
            },
            {
                id: "math-vec-007",
                topic: "Cross Product",
                difficulty: "Medium",
                question: "Find (i + 2j) × (3i + 4j).",
                options: [
                    "2k",
                    "-2k",
                    "10k",
                    "-10k"
                ],
                answer: 1,
                explanation: "Using i × j = k and j × i = -k, the cross product is 4k - 6k = -2k."
            },
            {
                id: "math-vec-008",
                topic: "Scalar Projection",
                difficulty: "Hard",
                question: "Find the scalar projection of a = 3i + 4j on b = 4i + 3j.",
                options: ["12/5", "24/5", "5", "7"],
                answer: 1,
                explanation: "The scalar projection of a on b is (a · b)/|b|. Here a · b = 12 + 12 = 24 and |b| = 5. Therefore the projection is 24/5."
            },
            {
                id: "math-vec-009",
                topic: "Area Using Cross Product",
                difficulty: "Hard",
                question: "Find the area of the parallelogram formed by vectors a = i + 2j and b = 3i + j.",
                options: ["3", "4", "5", "6"],
                answer: 2,
                explanation: "The area of a parallelogram is |a × b|. Here a × b = (1×1 - 2×3)k = -5k. Its magnitude is 5."
            }
        ],

        test: [
            {
                id: "math-vect-001",
                topic: "Magnitude of a Vector",
                difficulty: "Foundation",
                question: "Find the magnitude of a = 2i - 3j + 6k.",
                options: ["5", "6", "7", "8"],
                answer: 2,
                explanation: "|a| = √(2² + (-3)² + 6²) = √(4 + 9 + 36) = √49 = 7."
            },
            {
                id: "math-vect-002",
                topic: "Dot Product",
                difficulty: "Medium",
                question: "If a = i + 2j + 3k and b = 2i - j + k, find a · b.",
                options: ["1", "2", "3", "4"],
                answer: 2,
                explanation: "a · b = (1)(2) + (2)(-1) + (3)(1) = 2 - 2 + 3 = 3."
            },
            {
                id: "math-vect-003",
                topic: "Angle Between Vectors",
                difficulty: "Medium",
                question: "Two nonzero vectors a and b satisfy a · b = |a||b|/2. Find the angle between them.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 2,
                explanation: "Using a · b = |a||b|cos(θ), we get cos(θ) = 1/2. Hence θ = 60°."
            },
            {
                id: "math-vect-004",
                topic: "Cross Product",
                difficulty: "Medium",
                question: "Find i × (j + k).",
                options: [
                    "j + k",
                    "k - j",
                    "j - k",
                    "-j - k"
                ],
                answer: 1,
                explanation: "Using i × j = k and i × k = -j, we get i × (j + k) = k - j."
            },
            {
                id: "math-vect-005",
                topic: "Scalar Triple Product",
                difficulty: "Hard",
                question: "Find the scalar triple product a · (b × c), where a = i + j, b = j + k and c = k + i.",
                options: ["0", "1", "2", "3"],
                answer: 2,
                explanation: "b × c = (j + k) × (k + i) = i + j - k. Then a · (b × c) = (i + j) · (i + j - k) = 1 + 1 = 2."
            },
            {
                id: "math-vect-006",
                topic: "Vector Identities",
                difficulty: "Hard",
                question: "If |a| = 3, |b| = 4 and the angle between them is 60°, find |a + b|.",
                options: [
                    "5",
                    "√37",
                    "7",
                    "√13"
                ],
                answer: 1,
                explanation: "|a + b|² = |a|² + |b|² + 2|a||b|cos(60°) = 9 + 16 + 12 = 37. Therefore |a + b| = √37."
            }

        ]
    },

    "Three-Dimensional Geometry": {
        practice: [
            {
                id: "math-3d-001",
                topic: "Distance Between Points",
                difficulty: "Foundation",
                question: "Find the distance between A(1, 2, 3) and B(4, 6, 3).",
                options: ["3", "4", "5", "7"],
                answer: 2,
                explanation: "Distance = √[(4-1)² + (6-2)² + (3-3)²] = √(9+16) = 5."
            },
            {
                id: "math-3d-002",
                topic: "Direction Ratios",
                difficulty: "Foundation",
                question: "Find the direction ratios of the line joining A(1, 2, 3) and B(3, 5, 7).",
                options: [
                    "(1, 2, 3)",
                    "(2, 3, 4)",
                    "(3, 5, 7)",
                    "(4, 7, 10)"
                ],
                answer: 1,
                explanation: "Direction ratios are proportional to the coordinate differences B-A = (3-1, 5-2, 7-3) = (2, 3, 4)."
            },
            {
                id: "math-3d-003",
                topic: "Direction Cosines",
                difficulty: "Foundation",
                question: "If a line has direction ratios (3, 4, 0), find its direction cosines in the same direction.",
                options: [
                    "(3/5, 4/5, 0)",
                    "(3/4, 4/3, 0)",
                    "(3, 4, 0)",
                    "(1/3, 1/4, 0)"
                ],
                answer: 0,
                explanation: "Normalize the direction ratios. Their magnitude is √(3²+4²) = 5, giving direction cosines (3/5, 4/5, 0)."
            },
            {
                id: "math-3d-004",
                topic: "Equation of a Plane",
                difficulty: "Foundation",
                question: "Which plane passes through (1, 2, 3) and has normal vector (2, -1, 1)?",
                options: [
                    "2x - y + z = 3",
                    "2x + y + z = 7",
                    "x - 2y + z = 0",
                    "2x - y - z = -3"
                ],
                answer: 0,
                explanation: "The point-normal form is 2(x-1) - (y-2) + (z-3) = 0. Simplifying gives 2x - y + z = 3."
            },
            {
                id: "math-3d-005",
                topic: "Equation of a Line",
                difficulty: "Medium",
                question: "A line passes through (1, -2, 3) and has direction ratios (2, 1, -1). Which is its symmetric equation?",
                options: [
                    "(x-1)/2 = (y+2)/1 = (z-3)/(-1)",
                    "(x+1)/2 = (y-2)/1 = (z+3)/(-1)",
                    "(x-1)/1 = (y+2)/2 = (z-3)/(-1)",
                    "(x-1)/2 = (y+2)/(-1) = (z-3)/1"
                ],
                answer: 0,
                explanation: "For a line through (x₁,y₁,z₁) with direction ratios (a,b,c), the symmetric form is (x-x₁)/a = (y-y₁)/b = (z-z₁)/c. Substitute the given values."
            },
            {
                id: "math-3d-006",
                topic: "Angle Between Lines",
                difficulty: "Medium",
                question: "Find the acute angle between lines with direction vectors (1, 1, 0) and (1, 0, 1).",
                options: ["30°", "45°", "60°", "90°"],
                answer: 2,
                explanation: "The dot product is 1, and both vector magnitudes are √2. Thus cos(θ) = 1/(√2×√2) = 1/2, giving θ = 60°."
            },
            {
                id: "math-3d-007",
                topic: "Distance from a Point to a Plane",
                difficulty: "Medium",
                question: "Find the perpendicular distance from (1, 2, 3) to the plane 2x - y + 2z - 6 = 0.",
                options: ["0", "1/3", "2/3", "1"],
                answer: 0,
                explanation: "Distance = |2(1)-2+2(3)-6|/√(2²+(-1)²+2²) = |0|/3 = 0. The point lies on the plane."
            },
            {
                id: "math-3d-008",
                topic: "Angle Between Planes",
                difficulty: "Hard",
                question: "Find the acute angle between the planes x + y + z = 1 and x - y = 2.",
                options: ["0°", "45°", "60°", "90°"],
                answer: 3,
                explanation: "Their normal vectors are n₁ = (1,1,1) and n₂ = (1,-1,0). The dot product is 1-1+0 = 0. Therefore the planes are perpendicular, and the angle is 90°."
            },
            {
                id: "math-3d-009",
                topic: "Shortest Distance Between Skew Lines",
                difficulty: "Hard",
                question: "Find the shortest distance between the lines r = (0,0,0) + λ(1,0,0) and r = (0,1,1) + μ(0,1,0).",
                options: ["0", "1", "√2", "2"],
                answer: 1,
                explanation: "The lines have direction vectors a = (1,0,0) and b = (0,1,0). Their cross product is (0,0,1). With joining vector (0,1,1), shortest distance = |(0,1,1)·(0,0,1)|/|(0,0,1)| = 1."
            }
        ],

        test: [
            {
                id: "math-3dt-001",
                topic: "Direction Cosines",
                difficulty: "Foundation",
                question: "If l, m and n are the direction cosines of a line, which identity must hold?",
                options: [
                    "l + m + n = 1",
                    "l² + m² + n² = 1",
                    "lm + mn + nl = 1",
                    "l² + m² + n² = 0"
                ],
                answer: 1,
                explanation: "Direction cosines are components of a unit direction vector. Therefore l² + m² + n² = 1."
            },
            {
                id: "math-3dt-002",
                topic: "Equation of a Plane",
                difficulty: "Medium",
                question: "Find the equation of the plane passing through (2, 0, -1) and perpendicular to the x-axis.",
                options: [
                    "x = 2",
                    "y = 0",
                    "z = -1",
                    "x + y + z = 1"
                ],
                answer: 0,
                explanation: "A plane perpendicular to the x-axis has normal vector (1,0,0). Through (2,0,-1), its equation is x-2 = 0, or x = 2."
            },
            {
                id: "math-3dt-003",
                topic: "Angle Between a Line and a Plane",
                difficulty: "Medium",
                question: "Find the acute angle between a line with direction vector (1,0,1) and the plane x + z = 0.",
                options: ["0°", "30°", "45°", "90°"],
                answer: 3,
                explanation: "The plane has normal vector (1,0,1), parallel to the line's direction vector. Hence the line is perpendicular to the plane, giving an angle of 90°."
            },
            {
                id: "math-3dt-004",
                topic: "Distance Between Parallel Planes",
                difficulty: "Medium",
                question: "Find the distance between the parallel planes 2x - y + 2z = 3 and 2x - y + 2z = 9.",
                options: ["1", "2", "3", "6"],
                answer: 1,
                explanation: "For planes ax+by+cz=d₁ and ax+by+cz=d₂, distance = |d₂-d₁|/√(a²+b²+c²). Here it is |9-3|/√9 = 6/3 = 2."
            },
            {
                id: "math-3dt-005",
                topic: "Intersection of Planes",
                difficulty: "Hard",
                question: "Find a direction vector of the line of intersection of the planes x + y + z = 1 and x - y + z = 3.",
                options: [
                    "(1, 0, 1)",
                    "(1, 0, -1)",
                    "(0, 1, 0)",
                    "(1, 1, 1)"
                ],
                answer: 1,
                explanation: "The normals are (1,1,1) and (1,-1,1). Their cross product is (2,0,-2), which is parallel to (1,0,-1). This gives the intersection line's direction."
            },
            {
                id: "math-3dt-006",
                topic: "Foot of Perpendicular",
                difficulty: "Hard",
                question: "Find the foot of the perpendicular from P(1,2,3) to the plane x + y + z = 0.",
                options: [
                    "(-1,0,1)",
                    "(0,1,2)",
                    "(1,2,-3)",
                    "(-2,-1,0)"
                ],
                answer: 0,
                explanation: "The plane's normal is (1,1,1). The foot H = P - [(1+2+3)/(1²+1²+1²)](1,1,1) = (1,2,3) - 2(1,1,1) = (-1,0,1)."
            }

        ]
    },

    "Probability": {
        practice: [
            {
                id: "math-prob-001",
                topic: "Basic Probability",
                difficulty: "Foundation",
                question: "A fair six-sided die is rolled once. What is the probability of getting an even number?",
                options: ["1/6", "1/3", "1/2", "2/3"],
                answer: 2,
                explanation: "The even outcomes are 2, 4 and 6. There are 3 favorable outcomes out of 6 equally likely outcomes. Probability = 3/6 = 1/2."
            },
            {
                id: "math-prob-002",
                topic: "Sample Space",
                difficulty: "Foundation",
                question: "Two fair coins are tossed simultaneously. What is the probability of getting exactly one head?",
                options: ["1/4", "1/2", "3/4", "1"],
                answer: 1,
                explanation: "The sample space is {HH, HT, TH, TT}. Exactly one head occurs in HT and TH. Probability = 2/4 = 1/2."
            },
            {
                id: "math-prob-003",
                topic: "Complementary Events",
                difficulty: "Foundation",
                question: "If P(A) = 0.35, find the probability that event A does not occur.",
                options: ["0.35", "0.55", "0.65", "0.75"],
                answer: 2,
                explanation: "The complement rule states P(A') = 1 - P(A). Therefore P(A') = 1 - 0.35 = 0.65."
            },
            {
                id: "math-prob-004",
                topic: "Addition Rule",
                difficulty: "Foundation",
                question: "If A and B are mutually exclusive events with P(A) = 0.3 and P(B) = 0.4, find P(A ∪ B).",
                options: ["0.12", "0.5", "0.7", "1"],
                answer: 2,
                explanation: "For mutually exclusive events, P(A ∩ B) = 0. Thus P(A ∪ B) = P(A) + P(B) = 0.3 + 0.4 = 0.7."
            },
            {
                id: "math-prob-005",
                topic: "Independent Events",
                difficulty: "Medium",
                question: "If A and B are independent events with P(A) = 1/2 and P(B) = 1/3, find P(A ∩ B).",
                options: ["1/6", "1/5", "2/3", "5/6"],
                answer: 0,
                explanation: "For independent events, P(A ∩ B) = P(A)P(B) = (1/2)(1/3) = 1/6."
            },
            {
                id: "math-prob-006",
                topic: "Conditional Probability",
                difficulty: "Medium",
                question: "If P(A ∩ B) = 1/4 and P(B) = 1/2, find P(A|B).",
                options: ["1/8", "1/4", "1/2", "3/4"],
                answer: 2,
                explanation: "Conditional probability is P(A|B) = P(A ∩ B)/P(B). Thus P(A|B) = (1/4)/(1/2) = 1/2."
            },
            {
                id: "math-prob-007",
                topic: "Probability Using Combinations",
                difficulty: "Medium",
                question: "A bag contains 5 red balls and 3 blue balls. Two balls are drawn without replacement. What is the probability that both are red?",
                options: ["5/14", "5/8", "10/21", "25/64"],
                answer: 0,
                explanation: "The probability is (5/8)(4/7) = 20/56 = 5/14. Equivalently, C(5,2)/C(8,2) = 10/28 = 5/14."
            },
            {
                id: "math-prob-008",
                topic: "Bayes' Theorem",
                difficulty: "Hard",
                question: "A factory has two machines. Machine A produces 60% of the items with a 2% defect rate, while Machine B produces 40% with a 5% defect rate. If an item is defective, what is the probability it came from Machine B?",
                options: ["3/8", "1/2", "5/8", "3/4"],
                answer: 2,
                explanation: "By Bayes' theorem, P(B|D) = P(D|B)P(B)/P(D). Here P(D) = 0.02(0.6) + 0.05(0.4) = 0.032. Thus P(B|D) = 0.02/0.032 = 5/8."
            },
            {
                id: "math-prob-009",
                topic: "At Least One Event",
                difficulty: "Hard",
                question: "Three fair coins are tossed. What is the probability of getting at least one head?",
                options: ["1/2", "3/4", "7/8", "1/8"],
                answer: 2,
                explanation: "Use the complement rule. The probability of no heads (TTT) is (1/2)³ = 1/8. Therefore P(at least one head) = 1 - 1/8 = 7/8."
            }
        ],

        test: [
            {
                id: "math-probt-001",
                topic: "Classical Probability",
                difficulty: "Foundation",
                question: "A card is drawn randomly from a standard deck of 52 cards. What is the probability of drawing an ace?",
                options: ["1/52", "1/26", "1/13", "4/13"],
                answer: 2,
                explanation: "There are 4 aces in a standard deck of 52 cards. Probability = 4/52 = 1/13."
            },
            {
                id: "math-probt-002",
                topic: "Addition Rule",
                difficulty: "Medium",
                question: "If P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, find P(A ∪ B).",
                options: ["0.5", "0.6", "0.7", "0.9"],
                answer: 2,
                explanation: "Use P(A ∪ B) = P(A) + P(B) - P(A ∩ B). Thus P(A ∪ B) = 0.5 + 0.4 - 0.2 = 0.7."
            },
            {
                id: "math-probt-003",
                topic: "Conditional Probability",
                difficulty: "Medium",
                question: "Two fair dice are rolled. Given that their sum is 8, what is the probability that one of the dice shows 3?",
                options: ["1/5", "2/5", "1/2", "3/5"],
                answer: 1,
                explanation: "The ordered outcomes with sum 8 are (2,6), (3,5), (4,4), (5,3), (6,2). Two of these contain a 3, so the conditional probability is 2/5."
            },
            {
                id: "math-probt-004",
                topic: "Independent Trials",
                difficulty: "Medium",
                question: "A fair die is rolled three times. What is the probability of getting exactly two sixes?",
                options: ["5/72", "1/36", "25/216", "1/72"],
                answer: 0,
                explanation: "Using the binomial probability formula, P(exactly two sixes) = C(3,2)(1/6)²(5/6) = 3 × (1/36) × (5/6) = 5/72."
            },
            {
                id: "math-probt-005",
                topic: "Bayes' Theorem",
                difficulty: "Hard",
                question: "Box A contains 3 red and 2 blue balls. Box B contains 1 red and 4 blue balls. A box is selected with equal probability and one ball is drawn. Given that the ball is red, what is the probability that Box A was selected?",
                options: ["1/2", "2/3", "3/4", "4/5"],
                answer: 2,
                explanation: "P(A) = P(B) = 1/2, P(R|A) = 3/5 and P(R|B) = 1/5. By Bayes' theorem, P(A|R) = [(1/2)(3/5)]/[(1/2)(3/5)+(1/2)(1/5)] = 3/4."
            },
            {
                id: "math-probt-006",
                topic: "Probability Without Replacement",
                difficulty: "Hard",
                question: "A bag contains 4 white and 6 black balls. Three balls are drawn without replacement. What is the probability of drawing exactly two white balls?",
                options: ["1/5", "3/10", "2/5", "1/2"],
                answer: 1,
                explanation: "Choose 2 white balls from 4 and 1 black ball from 6. Favorable selections = C(4,2)C(6,1) = 6 × 6 = 36. Total selections = C(10,3) = 120. Probability = 36/120 = 3/10."
            }

        ]
    },

    "Statistics": {
        practice: [
            {
                id: "math-stat-001",
                topic: "Arithmetic Mean",
                difficulty: "Foundation",
                question: "Find the arithmetic mean of 4, 6, 8, 10 and 12.",
                options: ["6", "7", "8", "9"],
                answer: 2,
                explanation: "Mean = (4+6+8+10+12)/5 = 40/5 = 8."
            },
            {
                id: "math-stat-002",
                topic: "Median",
                difficulty: "Foundation",
                question: "Find the median of the data: 3, 7, 2, 9, 5.",
                options: ["3", "5", "7", "9"],
                answer: 1,
                explanation: "Arrange the values in ascending order: 2, 3, 5, 7, 9. The middle value is 5, so the median is 5."
            },
            {
                id: "math-stat-003",
                topic: "Mode",
                difficulty: "Foundation",
                question: "Find the mode of the data: 2, 4, 4, 5, 6, 4, 7.",
                options: ["2", "4", "5", "6"],
                answer: 1,
                explanation: "The mode is the value that occurs most frequently. Here 4 appears three times, more than any other value."
            },
            {
                id: "math-stat-004",
                topic: "Range",
                difficulty: "Foundation",
                question: "Find the range of the data: 12, 18, 7, 25, 15.",
                options: ["12", "15", "18", "25"],
                answer: 2,
                explanation: "Range = maximum value - minimum value = 25 - 7 = 18."
            },
            {
                id: "math-stat-005",
                topic: "Variance",
                difficulty: "Medium",
                question: "Find the population variance of the data: 2, 4, 6.",
                options: ["2", "8/3", "4", "8"],
                answer: 1,
                explanation: "The mean is 4. Population variance = [(2-4)²+(4-4)²+(6-4)²]/3 = (4+0+4)/3 = 8/3."
            },
            {
                id: "math-stat-006",
                topic: "Standard Deviation",
                difficulty: "Medium",
                question: "If the population variance of a data set is 25, find its standard deviation.",
                options: ["5", "10", "25", "625"],
                answer: 0,
                explanation: "Standard deviation is the nonnegative square root of variance. Therefore σ = √25 = 5."
            },
            {
                id: "math-stat-007",
                topic: "Mean of Frequency Distribution",
                difficulty: "Medium",
                question: "The values 1, 2 and 3 have frequencies 2, 3 and 5 respectively. Find their mean.",
                options: ["2", "2.3", "2.5", "2.7"],
                answer: 1,
                explanation: "Mean = Σfx/Σf = (1×2+2×3+3×5)/(2+3+5) = 23/10 = 2.3."
            },
            {
                id: "math-stat-008",
                topic: "Combined Mean",
                difficulty: "Hard",
                question: "The mean of 20 observations is 15, and the mean of another 30 observations is 25. Find the combined mean.",
                options: ["19", "20", "21", "22"],
                answer: 2,
                explanation: "Combined mean = (20×15+30×25)/(20+30) = (300+750)/50 = 21."
            },
            {
                id: "math-stat-009",
                topic: "Transformation of Variance",
                difficulty: "Hard",
                question: "A data set has variance 9. Every observation is multiplied by 2 and then increased by 5. Find the variance of the transformed data.",
                options: ["18", "25", "36", "49"],
                answer: 2,
                explanation: "For the transformation y = ax+b, variance(y) = a² variance(x). Here a = 2, so the new variance is 2²×9 = 36. Adding 5 does not affect variance."
            }
        ],

        test: [
            {
                id: "math-statt-001",
                topic: "Median",
                difficulty: "Foundation",
                question: "Find the median of the data: 4, 8, 10, 12, 16, 20.",
                options: ["10", "11", "12", "13"],
                answer: 1,
                explanation: "There are 6 observations. The median is the average of the 3rd and 4th values: (10+12)/2 = 11."
            },
            {
                id: "math-statt-002",
                topic: "Missing Observation",
                difficulty: "Medium",
                question: "The mean of five numbers is 12. Four of the numbers are 8, 10, 14 and 16. Find the fifth number.",
                options: ["10", "11", "12", "14"],
                answer: 2,
                explanation: "The sum of five numbers is 5×12 = 60. The known numbers sum to 8+10+14+16 = 48. Therefore the missing number is 60-48 = 12."
            },
            {
                id: "math-statt-003",
                topic: "Variance Formula",
                difficulty: "Medium",
                question: "For a data set, the mean of the observations is 5 and the mean of their squares is 29. Find the population variance.",
                options: ["2", "4", "5", "9"],
                answer: 1,
                explanation: "Variance = mean of squares - (mean)² = 29 - 5² = 29-25 = 4."
            },
            {
                id: "math-statt-004",
                topic: "Standard Deviation",
                difficulty: "Medium",
                question: "Find the population standard deviation of the data: 1, 3, 5, 7.",
                options: ["√3", "√5", "√6", "5"],
                answer: 1,
                explanation: "The mean is 4. Population variance = [(1-4)²+(3-4)²+(5-4)²+(7-4)²]/4 = (9+1+1+9)/4 = 5. Hence standard deviation = √5."
            },
            {
                id: "math-statt-005",
                topic: "Combined Variance",
                difficulty: "Hard",
                question: "Two groups contain 5 observations each. Their means are 4 and 6, and their population variances are 2 and 2 respectively. Find the population variance of all 10 observations combined.",
                options: ["2", "3", "4", "5"],
                answer: 1,
                explanation: "The combined mean is 5. Combined variance = [5(2+(4-5)²)+5(2+(6-5)²)]/10 = [5×3+5×3]/10 = 3."
            },
            {
                id: "math-statt-006",
                topic: "JEE Statistical Applications",
                difficulty: "Hard",
                question: "The mean of 10 observations is 20. One observation was incorrectly recorded as 30 instead of 20. Find the correct mean.",
                options: ["18", "19", "20", "21"],
                answer: 1,
                explanation: "The incorrect total is 10×20 = 200. Correct total = 200-30+20 = 190. Correct mean = 190/10 = 19."
            }

        ]
    },

    "Mathematical Reasoning": {
        practice: [
            {
                id: "math-mr-001",
                topic: "Mathematical Statements",
                difficulty: "Foundation",
                question: "Which of the following is a mathematical statement?",
                options: [
                    "What is your name?",
                    "Close the door.",
                    "7 is a prime number.",
                    "Please solve this equation."
                ],
                answer: 2,
                explanation: "A mathematical statement is a declarative sentence that has a definite truth value. '7 is a prime number' is true, so it is a statement."
            },
            {
                id: "math-mr-002",
                topic: "Negation",
                difficulty: "Foundation",
                question: "What is the negation of the statement '5 is greater than 3'?",
                options: [
                    "5 is less than 3",
                    "5 is less than or equal to 3",
                    "5 is equal to 3",
                    "3 is greater than 5"
                ],
                answer: 1,
                explanation: "The negation of a > b is a ≤ b. Therefore the negation of '5 > 3' is '5 ≤ 3'."
            },
            {
                id: "math-mr-003",
                topic: "Logical Connectives",
                difficulty: "Foundation",
                question: "If p is true and q is false, what is the truth value of p ∧ q?",
                options: [
                    "True",
                    "False",
                    "Cannot be determined",
                    "Both true and false"
                ],
                answer: 1,
                explanation: "The conjunction p ∧ q is true only when both p and q are true. Since q is false, p ∧ q is false."
            },
            {
                id: "math-mr-004",
                topic: "Disjunction",
                difficulty: "Foundation",
                question: "If p is false and q is true, what is the truth value of p ∨ q?",
                options: [
                    "True",
                    "False",
                    "Undefined",
                    "Cannot be determined"
                ],
                answer: 0,
                explanation: "The inclusive disjunction p ∨ q is true when at least one statement is true. Since q is true, p ∨ q is true."
            },
            {
                id: "math-mr-005",
                topic: "Conditional Statements",
                difficulty: "Medium",
                question: "When is the implication p → q false?",
                options: [
                    "When p is false and q is false",
                    "When p is false and q is true",
                    "When p is true and q is false",
                    "When p is true and q is true"
                ],
                answer: 2,
                explanation: "A conditional statement p → q is false only when the hypothesis p is true and the conclusion q is false."
            },
            {
                id: "math-mr-006",
                topic: "Converse of a Statement",
                difficulty: "Medium",
                question: "What is the converse of the implication p → q?",
                options: [
                    "¬p → ¬q",
                    "¬q → ¬p",
                    "q → p",
                    "p ∧ q"
                ],
                answer: 2,
                explanation: "The converse is obtained by interchanging the hypothesis and conclusion. Thus the converse of p → q is q → p."
            },
            {
                id: "math-mr-007",
                topic: "Contrapositive",
                difficulty: "Medium",
                question: "What is the contrapositive of p → q?",
                options: [
                    "q → p",
                    "¬p → ¬q",
                    "¬q → ¬p",
                    "p → ¬q"
                ],
                answer: 2,
                explanation: "The contrapositive is formed by negating both parts and reversing their order. Therefore the contrapositive of p → q is ¬q → ¬p."
            },
            {
                id: "math-mr-008",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Which expression is logically equivalent to ¬(p ∧ q)?",
                options: [
                    "¬p ∧ ¬q",
                    "¬p ∨ ¬q",
                    "p ∨ q",
                    "p ∧ ¬q"
                ],
                answer: 1,
                explanation: "By De Morgan's law, the negation of a conjunction is the disjunction of the negations: ¬(p ∧ q) ≡ ¬p ∨ ¬q."
            },
            {
                id: "math-mr-009",
                topic: "Tautologies",
                difficulty: "Hard",
                question: "Which of the following is a tautology?",
                options: [
                    "p ∧ ¬p",
                    "p ∨ ¬p",
                    "p ∧ q",
                    "p → ¬p"
                ],
                answer: 1,
                explanation: "The expression p ∨ ¬p is always true, regardless of the truth value of p. This is the law of excluded middle."
            }
        ],

        test: [
            {
                id: "math-mrt-001",
                topic: "Truth Values",
                difficulty: "Foundation",
                question: "If p is false, what is the truth value of ¬p?",
                options: [
                    "True",
                    "False",
                    "Undefined",
                    "Depends on q"
                ],
                answer: 0,
                explanation: "Negation reverses the truth value of a statement. Since p is false, ¬p is true."
            },
            {
                id: "math-mrt-002",
                topic: "Implication",
                difficulty: "Medium",
                question: "Which expression is logically equivalent to p → q?",
                options: [
                    "p ∨ q",
                    "¬p ∨ q",
                    "p ∧ q",
                    "¬p ∧ q"
                ],
                answer: 1,
                explanation: "The implication p → q is logically equivalent to ¬p ∨ q. Both are false only when p is true and q is false."
            },
            {
                id: "math-mrt-003",
                topic: "Biconditional Statements",
                difficulty: "Medium",
                question: "When is the biconditional p ↔ q true?",
                options: [
                    "Only when p is true",
                    "Only when q is false",
                    "When p and q have the same truth value",
                    "When p and q have opposite truth values"
                ],
                answer: 2,
                explanation: "The biconditional p ↔ q is true when both statements are true or both are false."
            },
            {
                id: "math-mrt-004",
                topic: "Negation of Quantified Statements",
                difficulty: "Medium",
                question: "What is the negation of 'All real numbers are positive'?",
                options: [
                    "All real numbers are negative",
                    "No real number is positive",
                    "At least one real number is not positive",
                    "At least one real number is positive"
                ],
                answer: 2,
                explanation: "The negation of 'All elements have property P' is 'There exists at least one element that does not have property P'."
            },
            {
                id: "math-mrt-005",
                topic: "Logical Equivalence",
                difficulty: "Hard",
                question: "Simplify the logical expression (p ∨ q) ∧ (p ∨ ¬q).",
                options: [
                    "p",
                    "q",
                    "¬p",
                    "p ∧ q"
                ],
                answer: 0,
                explanation: "By distributivity, (p ∨ q) ∧ (p ∨ ¬q) ≡ p ∨ (q ∧ ¬q). Since q ∧ ¬q is always false, the expression simplifies to p."
            },
            {
                id: "math-mrt-006",
                topic: "Logical Reasoning",
                difficulty: "Hard",
                question: "Given that p → q is true and p is true, what can be concluded?",
                options: [
                    "q is false",
                    "q is true",
                    "p is false",
                    "Nothing can be concluded about q"
                ],
                answer: 1,
                explanation: "By the rule of modus ponens, if p → q is true and p is true, then q must be true."
            }

        ]
    },

    "Mathematical Induction": {
        practice: [
            {
                id: "math-mi-001",
                topic: "Principle of Mathematical Induction",
                difficulty: "Foundation",
                question: "Which two steps are essential to prove a statement P(n) for all positive integers n using mathematical induction?",
                options: [
                    "Prove P(1) and P(2) only",
                    "Prove P(1) and prove P(k) implies P(k+1)",
                    "Prove P(k) for one arbitrary integer",
                    "Prove P(1) and P(100)"
                ],
                answer: 1,
                explanation: "Mathematical induction requires a base case, usually P(1), and an inductive step showing that P(k) implies P(k+1) for every k ≥ 1."
            },
            {
                id: "math-mi-002",
                topic: "Base Case",
                difficulty: "Foundation",
                question: "For the identity 1 + 2 + ... + n = n(n+1)/2, what does the base case n = 1 verify?",
                options: [
                    "1 = 0",
                    "1 = 1",
                    "2 = 1",
                    "1 = 2"
                ],
                answer: 1,
                explanation: "For n = 1, the left side is 1 and the right side is 1(1+1)/2 = 1. Hence the base case holds."
            },
            {
                id: "math-mi-003",
                topic: "Induction Hypothesis",
                difficulty: "Foundation",
                question: "To prove 1 + 3 + 5 + ... + (2n-1) = n² by induction, which statement should be assumed true for n = k?",
                options: [
                    "1 + 3 + ... + (2k-1) = k²",
                    "1 + 3 + ... + (2k-1) = 2k",
                    "1 + 3 + ... + (2k-1) = k(k+1)",
                    "1 + 3 + ... + (2k-1) = k³"
                ],
                answer: 0,
                explanation: "The induction hypothesis is the original statement with n replaced by k. Thus assume the sum of the first k odd positive integers equals k²."
            },
            {
                id: "math-mi-004",
                topic: "Inductive Step",
                difficulty: "Foundation",
                question: "When proving 1 + 2 + ... + n = n(n+1)/2 by induction, which term must be added to the sum for n = k to obtain the sum for n = k+1?",
                options: [
                    "k",
                    "k+1",
                    "2k+1",
                    "k²"
                ],
                answer: 1,
                explanation: "The sum through k+1 is the sum through k plus the next term, k+1."
            },
            {
                id: "math-mi-005",
                topic: "Sum of Squares",
                difficulty: "Medium",
                question: "Which formula gives 1² + 2² + ... + n²?",
                options: [
                    "n(n+1)/2",
                    "n(n+1)(2n+1)/6",
                    "n²(n+1)²/4",
                    "n(n+1)(n+2)/3"
                ],
                answer: 1,
                explanation: "The sum of the squares of the first n positive integers is n(n+1)(2n+1)/6. This identity can be proved by mathematical induction."
            },
            {
                id: "math-mi-006",
                topic: "Sum of Cubes",
                difficulty: "Medium",
                question: "Find 1³ + 2³ + ... + 10³ using the sum-of-cubes identity.",
                options: [
                    "2025",
                    "3025",
                    "3325",
                    "3625"
                ],
                answer: 1,
                explanation: "The identity is 1³ + 2³ + ... + n³ = [n(n+1)/2]². For n = 10, the sum is [10×11/2]² = 55² = 3025."
            },
            {
                id: "math-mi-007",
                topic: "Divisibility",
                difficulty: "Medium",
                question: "For every positive integer n, which number always divides 7ⁿ - 1?",
                options: [
                    "5",
                    "6",
                    "7",
                    "8"
                ],
                answer: 1,
                explanation: "Since 7 ≡ 1 (mod 6), we have 7ⁿ ≡ 1ⁿ ≡ 1 (mod 6). Therefore 7ⁿ - 1 is divisible by 6 for every positive integer n."
            },
            {
                id: "math-mi-008",
                topic: "Induction with Inequalities",
                difficulty: "Hard",
                question: "To prove 2ⁿ ≥ n+1 for all integers n ≥ 0 by induction, which inequality follows from the induction hypothesis 2ᵏ ≥ k+1?",
                options: [
                    "2ᵏ⁺¹ ≥ 2k+2",
                    "2ᵏ⁺¹ ≥ k",
                    "2ᵏ⁺¹ ≤ 2k+2",
                    "2ᵏ⁺¹ = k+2"
                ],
                answer: 0,
                explanation: "Multiplying the induction hypothesis by 2 gives 2^(k+1) ≥ 2(k+1) = 2k+2. Since 2k+2 ≥ k+2 for k ≥ 0, the statement holds at k+1."
            },
            {
                id: "math-mi-009",
                topic: "Divisibility by Induction",
                difficulty: "Hard",
                question: "Suppose 8 divides 3²ᵏ - 1. Which expression correctly rewrites 3²⁽ᵏ⁺¹⁾ - 1 to help prove the next induction step?",
                options: [
                    "3²ᵏ + 8",
                    "9(3²ᵏ - 1) + 8",
                    "3(3²ᵏ - 1) + 2",
                    "8(3²ᵏ - 1) + 9"
                ],
                answer: 1,
                explanation: "Since 3^[2(k+1)] = 9×3^(2k), we have 3^[2(k+1)] - 1 = 9(3^(2k)-1)+8. Both terms are divisible by 8 under the induction hypothesis."
            }
        ],

        test: [
            {
                id: "math-mit-001",
                topic: "Induction Base Case",
                difficulty: "Foundation",
                question: "To prove n! ≥ 2ⁿ⁻¹ for every integer n ≥ 1, what is the correct verification at n = 1?",
                options: [
                    "1! = 1 and 2⁰ = 1",
                    "1! = 1 and 2¹ = 2",
                    "1! = 0 and 2⁰ = 1",
                    "1! = 2 and 2⁰ = 1"
                ],
                answer: 0,
                explanation: "At n = 1, the inequality becomes 1! ≥ 2⁰, or 1 ≥ 1. Thus the base case is true."
            },
            {
                id: "math-mit-002",
                topic: "Arithmetic Series",
                difficulty: "Medium",
                question: "Using the identity 1 + 3 + ... + (2n-1) = n², find the sum of the first 20 positive odd integers.",
                options: [
                    "200",
                    "380",
                    "400",
                    "420"
                ],
                answer: 2,
                explanation: "The sum of the first n positive odd integers is n². For n = 20, the sum is 20² = 400."
            },
            {
                id: "math-mit-003",
                topic: "Inductive Step for Factorials",
                difficulty: "Medium",
                question: "Assume k! ≥ 2ᵏ⁻¹ for some integer k ≥ 1. Which inequality is obtained by multiplying both sides by k+1?",
                options: [
                    "(k+1)! ≥ (k+1)2ᵏ⁻¹",
                    "(k+1)! ≥ 2ᵏ⁻¹",
                    "(k+1)! ≤ (k+1)2ᵏ⁻¹",
                    "k! ≥ (k+1)2ᵏ"
                ],
                answer: 0,
                explanation: "Since k+1 is positive, multiplying k! ≥ 2^(k-1) by k+1 gives (k+1)! ≥ (k+1)2^(k-1). Since k+1 ≥ 2, this also proves (k+1)! ≥ 2^k."
            },
            {
                id: "math-mit-004",
                topic: "Geometric Series",
                difficulty: "Medium",
                question: "Which identity can be proved by induction for the sum 1 + 2 + 2² + ... + 2ⁿ?",
                options: [
                    "2ⁿ - 1",
                    "2ⁿ⁺¹ - 1",
                    "n(n+1)/2",
                    "2ⁿ + 1"
                ],
                answer: 1,
                explanation: "The sum of a geometric series with first term 1 and common ratio 2 is (2^(n+1)-1)/(2-1) = 2^(n+1)-1."
            },
            {
                id: "math-mit-005",
                topic: "Induction with Divisibility",
                difficulty: "Hard",
                question: "For all positive integers n, the expression 5²ⁿ - 1 is divisible by which of the following numbers?",
                options: [
                    "8",
                    "12",
                    "16",
                    "18"
                ],
                answer: 0,
                explanation: "5^(2n) = 25^n. Since 25 ≡ 1 (mod 8), we get 25^n - 1 ≡ 0 (mod 8). The other listed numbers do not divide the expression for every n; for n = 1, the value is 24."
            },
            {
                id: "math-mit-006",
                topic: "JEE Induction Applications",
                difficulty: "Hard",
                question: "Suppose 1² + 2² + ... + k² = k(k+1)(2k+1)/6. After adding (k+1)² and simplifying, what expression is obtained?",
                options: [
                    "(k+1)(k+2)(2k+3)/6",
                    "k(k+2)(2k+3)/6",
                    "(k+1)(k+2)(2k+1)/6",
                    "(k+1)²(k+2)/2"
                ],
                answer: 0,
                explanation: "Add (k+1)² to the assumed formula: k(k+1)(2k+1)/6 + (k+1)² = (k+1)[k(2k+1)+6(k+1)]/6 = (k+1)(2k²+7k+6)/6 = (k+1)(k+2)(2k+3)/6."
            }

        ]
    },

    "Linear Programming": {
        practice: [
            {
                id: "math-lp-001",
                topic: "Linear Programming Fundamentals",
                difficulty: "Foundation",
                question: "In a linear programming problem, what is the function that must be maximized or minimized called?",
                options: [
                    "Constraint function",
                    "Objective function",
                    "Feasible function",
                    "Boundary function"
                ],
                answer: 1,
                explanation: "The objective function is the linear expression whose value must be maximized or minimized subject to the given constraints."
            },
            {
                id: "math-lp-002",
                topic: "Linear Inequalities",
                difficulty: "Foundation",
                question: "Which point satisfies the inequality 2x + y ≤ 6?",
                options: [
                    "(3, 2)",
                    "(2, 1)",
                    "(4, 0)",
                    "(3, 3)"
                ],
                answer: 1,
                explanation: "Substitute (2,1): 2(2)+1 = 5 ≤ 6. The other points give values greater than 6."
            },
            {
                id: "math-lp-003",
                topic: "Feasible Region",
                difficulty: "Foundation",
                question: "What is the feasible region of a linear programming problem?",
                options: [
                    "The region satisfying only the objective function",
                    "The region satisfying all constraints simultaneously",
                    "The region outside every constraint",
                    "The region containing only the origin"
                ],
                answer: 1,
                explanation: "The feasible region is the set of all points satisfying every constraint, including any non-negativity restrictions."
            },
            {
                id: "math-lp-004",
                topic: "Non-Negativity Constraints",
                difficulty: "Foundation",
                question: "Which quadrant contains all points satisfying x ≥ 0 and y ≥ 0?",
                options: [
                    "First quadrant, including its boundary axes",
                    "Second quadrant only",
                    "Third quadrant only",
                    "Fourth quadrant only"
                ],
                answer: 0,
                explanation: "The constraints x ≥ 0 and y ≥ 0 describe the first quadrant together with the nonnegative portions of the coordinate axes."
            },
            {
                id: "math-lp-005",
                topic: "Objective Function",
                difficulty: "Medium",
                question: "For the objective function Z = 3x + 2y, find Z at the point (4, 5).",
                options: [
                    "17",
                    "20",
                    "22",
                    "25"
                ],
                answer: 2,
                explanation: "Substitute x = 4 and y = 5: Z = 3(4)+2(5) = 12+10 = 22."
            },
            {
                id: "math-lp-006",
                topic: "Corner-Point Method",
                difficulty: "Medium",
                question: "A feasible region has vertices (0,0), (4,0) and (0,3). Find the maximum value of Z = 2x + 3y.",
                options: [
                    "0",
                    "8",
                    "9",
                    "12"
                ],
                answer: 2,
                explanation: "Evaluate Z at the vertices: Z(0,0)=0, Z(4,0)=8 and Z(0,3)=9. The maximum value is 9."
            },
            {
                id: "math-lp-007",
                topic: "Boundary Lines",
                difficulty: "Medium",
                question: "Find the x-intercept of the boundary line 3x + 2y = 12.",
                options: [
                    "2",
                    "3",
                    "4",
                    "6"
                ],
                answer: 2,
                explanation: "At the x-intercept, y = 0. Therefore 3x = 12, giving x = 4."
            },
            {
                id: "math-lp-008",
                topic: "Optimal Solutions",
                difficulty: "Hard",
                question: "Maximize Z = 5x + 4y subject to x + y ≤ 6, x ≤ 4, y ≤ 5, x ≥ 0 and y ≥ 0. What is the maximum value?",
                options: [
                    "24",
                    "26",
                    "28",
                    "30"
                ],
                answer: 2,
                explanation: "The feasible vertices are (0,0), (4,0), (4,2), (1,5) and (0,5). Their objective values are 0, 20, 28, 25 and 20. Therefore the maximum is 28 at (4,2)."
            },
            {
                id: "math-lp-009",
                topic: "Multiple Optimal Solutions",
                difficulty: "Hard",
                question: "Maximize Z = 2x + 2y subject to x + y ≤ 5, x ≥ 0 and y ≥ 0. Which statement is correct?",
                options: [
                    "The maximum occurs only at (5,0)",
                    "The maximum occurs only at (0,5)",
                    "Every feasible point on x + y = 5 is optimal",
                    "The objective function has no maximum"
                ],
                answer: 2,
                explanation: "Since Z = 2(x+y), its maximum under x+y ≤ 5 is 10. Every point on the feasible line segment x+y=5, with x,y ≥ 0, gives Z=10."
            }
        ],

        test: [
            {
                id: "math-lpt-001",
                topic: "Feasible Solutions",
                difficulty: "Foundation",
                question: "Which point satisfies x + y ≤ 5, x ≥ 0 and y ≥ 0?",
                options: [
                    "(-1, 2)",
                    "(3, 3)",
                    "(2, 2)",
                    "(6, 0)"
                ],
                answer: 2,
                explanation: "The point (2,2) satisfies x+y=4 ≤ 5 and both coordinates are nonnegative. The other points violate at least one constraint."
            },
            {
                id: "math-lpt-002",
                topic: "Corner-Point Method",
                difficulty: "Medium",
                question: "The vertices of a feasible region are (0,0), (2,0), (2,3) and (0,4). Find the maximum of Z = 3x + 2y.",
                options: [
                    "6",
                    "8",
                    "10",
                    "12"
                ],
                answer: 3,
                explanation: "Evaluate Z at the vertices: 0, 6, 12 and 8 respectively. The maximum is 12 at (2,3)."
            },
            {
                id: "math-lpt-003",
                topic: "Minimum Value",
                difficulty: "Medium",
                question: "Minimize Z = 2x + 3y subject to x + y ≥ 4, x ≥ 0 and y ≥ 0. Find the minimum value.",
                options: [
                    "4",
                    "8",
                    "10",
                    "12"
                ],
                answer: 1,
                explanation: "The relevant boundary vertices are (4,0) and (0,4), giving Z=8 and Z=12. Since the coefficients are positive, moving farther into the unbounded feasible region cannot reduce the objective below 8. The minimum is 8 at (4,0)."
            },
            {
                id: "math-lpt-004",
                topic: "Intersection of Constraints",
                difficulty: "Medium",
                question: "Find the intersection point of the lines x + y = 6 and 2x + y = 9.",
                options: [
                    "(2,4)",
                    "(3,3)",
                    "(4,2)",
                    "(5,1)"
                ],
                answer: 1,
                explanation: "Subtract x+y=6 from 2x+y=9 to get x=3. Substituting gives y=3. Therefore the intersection is (3,3)."
            },
            {
                id: "math-lpt-005",
                topic: "JEE Linear Programming Applications",
                difficulty: "Hard",
                question: "Maximize Z = 4x + 3y subject to 2x + y ≤ 8, x + 2y ≤ 8, x ≥ 0 and y ≥ 0. Find the maximum value.",
                options: [
                    "16",
                    "56/3",
                    "20",
                    "64/3"
                ],
                answer: 1,
                explanation: "The feasible vertices are (0,0), (4,0), (8/3,8/3) and (0,4). Their objective values are 0, 16, 56/3 and 12. Hence the maximum is 56/3 at (8/3,8/3)."
            },
            {
                id: "math-lpt-006",
                topic: "Unbounded Feasible Regions",
                difficulty: "Hard",
                question: "Maximize Z = x + y subject to x - y ≤ 2, x ≥ 0 and y ≥ 0. Which conclusion is correct?",
                options: [
                    "The maximum is 2",
                    "The maximum is 4",
                    "The maximum is 0",
                    "There is no finite maximum"
                ],
                answer: 3,
                explanation: "For every t ≥ 0, the point (t,t) satisfies x-y=0 ≤ 2 and x,y ≥ 0. At these points Z=2t, which grows without bound. Therefore no finite maximum exists."
            }
        ]
    }
};


/* ==========================================
   BuildBright JEE Mathematics Validation
   ========================================== */

function validateJEEMathQuestions() {
    const chapters = Object.entries(jeeMathQuestions);

    let totalPractice = 0;
    let totalTest = 0;
    let totalErrors = 0;

    const usedIds = new Set();

    console.log("===== JEE MATHEMATICS VALIDATION =====");

    chapters.forEach(([chapterName, chapter]) => {
        const practice = chapter.practice || [];
        const test = chapter.test || [];

        totalPractice += practice.length;
        totalTest += test.length;

        if (practice.length !== 9 || test.length !== 6) {
            console.error(
                `Incorrect question count: ${chapterName}`,
                `Practice: ${practice.length}, Test: ${test.length}`
            );
            totalErrors++;
        }

        [...practice, ...test].forEach((question, index) => {
            if (!question.id || usedIds.has(question.id)) {
                console.error(
                    `Missing or duplicate ID in ${chapterName}`,
                    question.id
                );
                totalErrors++;
            }

            if (question.id) {
                usedIds.add(question.id);
            }

            if (
                !Array.isArray(question.options) ||
                question.options.length !== 4
            ) {
                console.error(
                    `Invalid options: ${chapterName}`,
                    question.id || index
                );
                totalErrors++;
            }

            if (
                !Number.isInteger(question.answer) ||
                question.answer < 0 ||
                question.answer > 3
            ) {
                console.error(
                    `Invalid answer index: ${chapterName}`,
                    question.id || index
                );
                totalErrors++;
            }

            if (
                !question.question ||
                !question.explanation ||
                !question.topic ||
                !["Foundation", "Medium", "Hard"].includes(
                    question.difficulty
                )
            ) {
                console.error(
                    `Missing or invalid question details: ${chapterName}`,
                    question.id || index
                );
                totalErrors++;
            }
        });

        console.log(
            `${chapterName}: ${practice.length} practice, ${test.length} test`
        );
    });

    console.log("-------------------------------------");
    console.log("Total Chapters:", chapters.length);
    console.log("Practice Questions:", totalPractice);
    console.log("Test Questions:", totalTest);
    console.log("Total Questions:", totalPractice + totalTest);
    console.log("Validation Errors:", totalErrors);

    if (
        chapters.length === 30 &&
        totalPractice === 270 &&
        totalTest === 180 &&
        totalErrors === 0
    ) {
        console.log("PASS: Mathematics question bank structure verified.");
    } else {
        console.warn("CHECK: Mathematics question bank needs review.");
    }
}

validateJEEMathQuestions();


