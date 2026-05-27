let numbers = [1, 2, 3, 4, 5];
let i = 0;

console.log("For Loop:");
for (i = 0; i < 5; i++) {
    console.log(numbers[i]);
}

console.log("While Loop:");
i = 5; // Reset i to 5 for the while loop
while (i > 0) {
    i--;
    console.log(numbers[i]);

}

console.log("Even Numbers:");
for (i = 0; i < 5; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}

console.log("Sum of numbers array:");
let sum = 0;
for (i = 0; i < 5; i++) {
    sum += numbers[i];
}
console.log(sum);
