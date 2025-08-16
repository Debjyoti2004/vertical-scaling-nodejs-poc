const target = 1_000_000_000; 
const startTime = Date.now();
let sum = 0;
for (let i = 0; i < target; i++) {
  sum += i;
}
const endTime = Date.now();
console.log(`Total time taken = ${endTime - startTime} ms`);
console.log(`Total sum: ${sum}`);