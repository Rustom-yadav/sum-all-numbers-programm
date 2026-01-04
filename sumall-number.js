function sumAll([n, m]) {
  let min = Math.min(n, m);
  let max = Math.max(n, m);
  let result = 0;

  for(let i = min; i <= max; i++) {
    result += i;
  }
  return result;
}

console.log(sumAll([4, 1]));
console.log(sumAll([5, 10]));
console.log(sumAll([10, 5]));
console.log(sumAll([6, 9]));
console.log(sumAll([21, 15]));
