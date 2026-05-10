const randomNumbers = [1, 5, 2, 8, 12, 4, 9, 3];

for (let i = 0; i < randomNumbers.length; i++) {
    if (randomNumbers [i] > 3 && randomNumbers[i] < 10) {
        console.log(randomNumbers[i]);   
    }
}

const numbers = [1, 2, 5, 9, 4, 13, 4, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers [i] === 4) {
        console.log ("Наявний!");
        break;
    }
}

const mass = [42, 2, 33, 11, 12, 10, 0];

const sum = mass.reduce((acc, curr) => acc + curr, 0);
const average = sum / mass.length;

console.log (average);

const animals = ["parrot", "bull", "bear", "monkey"];

const totalLength = animals.reduce((acc, curr) => acc + curr.length, 0);
console.log(totalLength);

const mixedArray = ["parrot", 140, "bull", true, 0, "bear", 47, "monkey"];

const stringsOnly = mixedArray.filter(item => typeof item === 'string');
console.log(stringsOnly);