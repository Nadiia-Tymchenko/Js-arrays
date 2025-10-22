// завдання 1
const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
for (let i = 0; i < week.length; i++) {
  console.log(week[i]);
}

// завдання 2
const numbers = [10, 20, 30, 40, 55, 63];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}
// завдання 3

const numbers3 = [1, 2, 3];
const numbers4 = [4, 5, 6];
let result3 = numbers3.concat(numbers4);
console.log(result3);

// завдання 4

const number4 = [6, 5, 4];
number4.reverse();
console.log(number4);

// завдання 5

const numbers5 = [1, 2, 3];
numbers5.push(4, 5, 6);
console.log(numbers5);

// завдання 6

const numbers6 = [7, 8, 9];
numbers6.unshift(1, 2, 3);
console.log(numbers6);

// завдання 7

const arr = ["aaa", "bbb", "ccc"];
console.log(arr[0]);
arr.shift();
console.log(arr);

// завдання 8

const arr1 = ["aaa", "bbb", "ccc"];
console.log(arr1[2]);
arr1.pop(2);
console.log(arr1);

// завдання 9

const arr2 = [9, 10, 11, 12, 13];
let newArr2 = arr2.slice(1);
console.log(newArr2);

// завдання 10

const arr3 = [1, 2, 3, 4, 5];
arr3.splice(1, 2);
console.log(arr3);

// завдання 11

const arr4 = [1, 2, 3, 4, 5];
const newArr4 = arr4.slice(2);
console.log(newArr4);

// завдання 12

const arr5 = [1, 2, 3, 4, 5];
arr5.push("vvv", "a", "hello");
arr5.splice(1, 0, "w", "trtr");
console.log(arr5);

// завдання 13*

let vowelsArray = ["a", "e", "i", "o", "u", "y"];
function countVowels(str, vowelsArray) {
  let count = 0;
  str = str.toLowerCase();

  for (let char of str) {
    if (vowelsArray.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("hello to you", vowelsArray));
console.log(countVowels("lorem ipsum dolor sit amet", vowelsArray));
