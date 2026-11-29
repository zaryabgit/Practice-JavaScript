const numbers = [10, 20, 30, 120, 120, 60, 12, -40, 90];
let largest;
let secondLargest;
let negative;
for (let i = 0; i < numbers.length; i++) {
  if(largest === undefined || numbers[i] > largest) {
    largest = numbers[i];
  } else if (secondLargest === undefined || numbers[i] > secondLargest) {
    secondLargest = numbers[i];
  } else if(negative === undefined || numbers[i] < 0) {
    negative = numbers[i];
  }
}
console.log(largest);
console.log(secondLargest);
console.log(negative);
