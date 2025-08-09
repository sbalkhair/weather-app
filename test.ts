//Write by @sbalkhair
// This file contains various array operations in TypeScript and javaScript.

const arr = [1, 2, 3, 4, 5];

arr.push(6); // [1, 2, 3, 4, 5, 6]
arr.pop(); // [1, 2, 3, 4, 5]
arr.shift(); // [2, 3, 4, 5]
arr.unshift(0); // [0, 1, 2, 3, 4, 5]
arr.splice(2, 1); // [0, 1, 3, 4, 5]
arr.slice(1, 3); // [1, 3]
arr.reverse(); // [5, 4, 3, 1, 0]
arr.sort((a, b) => a - b); // [0, 1, 3, 4, 5]
arr.indexOf(3); // 2
arr.includes(4); // true
arr.join(", "); // "0, 1, 3, 4, 5"
arr.map((x) => x * 2); // [0, 2, 6, 8, 10]
arr.filter((x) => x > 2); // [3, 4, 5]
arr.reduce((acc, x) => acc + x, 0); // 15
arr.forEach((x) => console.log(x)); // logs each element
arr.find((x) => x > 3); // 4
arr.findIndex((x) => x > 3); // 3
arr.every((x) => x > 0); // true
arr.some((x) => x < 3); // true
arr.fill(10); // [10, 10, 10, 10, 10]
arr.copyWithin(1, 3); // [10, 4, 5, 10, 10, 10]
arr.concat([6, 7]); // [10, 4, 5, 10, 10, 10, 6, 7]
arr.toString(); // "10,4,5,10,10,10,6,7"
arr.toLocaleString(); // "10,4,5,10,10,10,6,7"
arr.flat(); // [10, 4, 5, 10, 10, 10, 6, 7]
arr.flatMap((x) => [x, x * 2]); // [10, 20, 4, 8, 5, 10, 10, 20, 6, 12, 7, 14]
arr.at(2); // 5
arr.fill(0, 1, 3); // [10, 0, 0, 10, 10, 10, 6, 7]
arr.findLast((x) => x > 5); // 6
arr.findLastIndex((x) => x > 5); // 6
arr.toReversed(); // [7, 6, 10, 10, 10, 0, 0, 10]
arr.toSorted((a, b) => b - a); // [10, 10, 10, 7, 6, 5, 4, 0, 1]
arr.with(2, 100); // [10, 4, 100, 10, 10, 10, 6, 7]
arr.toSpliced(1, 2, 8, 9); // [10, 8, 9, 10, 10, 10, 6, 7]
arr.toSorted((a, b) => a - b); // [4, 5, 6, 7, 8, 9, 10, 10, 10]
arr.toSpliced(0, 1, 11); // [11, 4, 5, 6, 7, 8, 9, 10, 10, 10]
arr.toReversed(); // [10, 10, 10, 9, 8, 7, 6, 5, 4, 11]
arr.toSorted((a, b) => a - b); // [4, 5, 6, 7, 8, 9, 10,
