const calculate = (nums = []) => {
  // 1. Check if empty
  if (nums.length === 0) return { sum: 0, max: null, first: null, last: null };

  // 2. Sum using reduce
  const sum = nums.reduce((acc, curr) => acc + curr, 0);

  // 3. Max using Spread (...)
  const max = Math.max(...nums);

  // 4. Destructuring and indexing (Fixed spelling here)
  const [first] = nums; 
  const last = nums[nums.length - 1]; // Fixed 'lemgth' to 'length'

  // 5. Return (Fixed 'retur' to 'return')
  return {
    sum,
    max,
    first,
    last,
  };
}

const results = calculate([80, 70, 60, 40]);
console.log(results);