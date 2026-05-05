import Question from "../interfaces/Question";
const Questions: Question[] = [
  {
    id: 1,
    title: "Weird Algorithm",
    description: `
Consider an algorithm that takes as input a positive integer n. If n is even, the algorithm divides it by two, and if n is odd, the algorithm multiplies it by three and adds one. The algorithm repeats this, until n is one.\n For example, the sequence for n=3 is as follows:\n
3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1 \n
Your task is to simulate the execution of the algorithm for a given value of n.`,
    input: "The only input line contains an integer n.",
    output: "Print a line that contains all values of n during the algorithm.",
    constraints: "1 <= n <= 10^6",
    visibleTestcases: [
      {
        input: "3",
        output: "3 10 5 16 8 4 2 1",
      },
    ],
    HiddenTestcases: [
      {
        input: "3",
        output: "3 10 5 16 8 4 2 1",
      },
      {
        input: "7",
        output: "7 22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1 ",
      },
      {
        input: "27",
        output:
          "27 82 41 124 62 31 94 47 142 71 214 107 322 161 484 242 121 364 182 91 274 137 412 206 103 310 155 466 233 700 350 175 526 263 790 395 1186 593 1780 890 445 1336 668 334 167 502 251 754 377 1132 566 283 850 425 1276 638 319 958 479 1438 719 2158 1079 3238 1619 4858 2429 7288 3644 1822 911 2734 1367 4102 2051 6154 3077 9232 4616 2308 1154 577 1732 866 433 1300 650 325 976 488 244 122 61 184 92 46 23 70 35 106 53 160 80 40 20 10 5 16 8 4 2 1 ",
      },
    ],
  },
  {
    id: 2,
    title: "Missing Number",
    description: `You are given all numbers between 1,2,...,n except one. Your task is to find the missing number.`,
    input: `The first input line contains an integer n.\n
The second line contains n-1 numbers. Each number is distinct and between 1 and n (inclusive).`,
    output: `Print the missing number.`,
    constraints: `2 <= n <= 2 * 10^5`,
    visibleTestcases: [
      {
        input: `5
2 3 1 5`,
        output: "4",
      },
    ],
    HiddenTestcases: [
      {
        input: `2
2`,
        output: "1",
      },
      {
        input: `10
2 8 10 6 5 1 3 7 4`,
        output: "7 22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1 ",
      },
      {
        input: `100
27 4 16 47 24 38 61 94 98 79 22 50 75 89 64 78 9 10 30 76 73 58 21 37 44 70 60 45 12 92 84 34 25 57 90 96 69 20 97 87 67 65 83 33 40 74 95 39 100 48 53 59 19 1 28 66 72 54 68 2 32 91 86 6 13 62 81 5 17 77 41 35 99 14 80 56 36 31 29 85 7 11 8 93 15 88 43 3 52 82 51 26 55 63 42 23 49 46 18`,
        output: "71",
      },
    ],
  },
  {
    id: 4,
    title: "Increasing Array",
    description:
      "You are given an array of n integers. You want to modify the array so that it is increasing (each element is at least as large as the previous). On each move, you may increase the value of any element by one. What is the minimum number of moves required?",
    input:
      "The first input line contains an integer n. The second line contains n integers.",
    output: "Print the minimum number of moves.",
    constraints: "1 ≤ n ≤ 2×10^5",
    visibleTestcases: [{ input: "5\n3 2 5 1 7", output: "5" }],
    HiddenTestcases: [{ input: "3\n1 1 1", output: "0" }],
  },
  {
    id: 5,
    title: "Permutations",
    description:
      "A permutation of integers 1,2,…,n is called beautiful if there are no adjacent elements whose difference is 1. Given n, construct a beautiful permutation.",
    input: "The only input line contains an integer n.",
    output:
      "Print a beautiful permutation. If there are several solutions, you may print any of them. If there are no solutions, print NO SOLUTION.",
    constraints: "1 ≤ n ≤ 10^6",
    visibleTestcases: [{ input: "5", output: "2 4 1 3 5" }],
    HiddenTestcases: [{ input: "3", output: "NO SOLUTION" }],
  },
  {
    id: 6,
    title: "Number Spiral",
    description:
      "A number spiral is an infinite grid whose upper-left square has number 1. The spiral continues to the right in the first row and then proceeds in a square spiral pattern. Your task is to find the number at position (y,x).",
    input:
      "The first input line contains an integer t: the number of test cases. After this, there are t lines, each containing integers y and x.",
    output: "For each test case, print the number at position (y,x).",
    constraints: "1 ≤ t ≤ 10^5",
    visibleTestcases: [{ input: "1\n2 3", output: "8" }],
    HiddenTestcases: [{ input: "1\n1 1", output: "1" }],
  },
  {
    id: 7,
    title: "Two Knights",
    description:
      "Your task is to count for each k = 1,2,…,n the number of ways two knights can be placed on a k×k chessboard so that they do not attack each other.",
    input: "The only input line contains an integer n.",
    output: "Print n integers: the results for each k from 1 to n.",
    constraints: "1 ≤ n ≤ 10^4",
    visibleTestcases: [{ input: "3", output: "0\n6\n28" }],
    HiddenTestcases: [{ input: "2", output: "0\n6" }],
  },
  {
    id: 8,
    title: "Two Sets",
    description:
      "Your task is to divide the numbers 1,2,…,n into two sets of equal sum.",
    input: "The only input line contains an integer n.",
    output:
      "If the division is possible, print YES and the sets. Otherwise, print NO.",
    constraints: "1 ≤ n ≤ 10^6",
    visibleTestcases: [{ input: "7", output: "YES" }],
    HiddenTestcases: [{ input: "3", output: "NO" }],
  },
  {
    id: 9,
    title: "Bit Strings",
    description:
      "Your task is to calculate the number of bit strings of length n. Since the answer may be large, print it modulo 10^9+7.",
    input: "The only input line contains an integer n.",
    output: "Print the number of bit strings modulo 10^9+7.",
    constraints: "1 ≤ n ≤ 10^6",
    visibleTestcases: [{ input: "3", output: "8" }],
    HiddenTestcases: [{ input: "5", output: "32" }],
  },
  {
    id: 10,
    title: "Trailing Zeros",
    description:
      "Your task is to calculate the number of trailing zeros in the factorial n!.",
    input: "The only input line contains an integer n.",
    output: "Print the number of trailing zeros in n!.",
    constraints: "1 ≤ n ≤ 10^9",
    visibleTestcases: [{ input: "20", output: "4" }],
    HiddenTestcases: [{ input: "5", output: "1" }],
  },
];

export default Questions;
