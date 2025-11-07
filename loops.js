// TODO: Create an array called numbers with values 1 through 5
let numbers = [1, 2, 3, 4, 5];

// TODO: Write a for loop that prints each number in the array
for( let c = 1; c<=5; c++){
    console.log(c);
}

// TODO: Write a while loop that counts down from 5 to 1
let condition = 5;
while (condition >= 1) {
  console.log(condition);
  condition--;
}
 
// TODO: Create a loop that prints only even numbers from the numbers array
for(const b of numbers){
    if (b%2===0){
    console.log(b)
}
}

// TODO: Create a loop that calculates the sum of all numbers in the array
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log("Sum of all numbers:", sum);

