/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestIndex = function(nums) {
    for(let i=0; i<nums.length; ++i) {
        if(i === sumOfDigits(nums[i])) {
            return i;
        }
    }
    return -1;
};

function sumOfDigits(n) {
  n = Math.abs(Math.trunc(n)); // handles negative numbers and strips decimals
  let sum = 0;

  while (n > 0) {
    sum += n % 10;             // grab the last digit
    n = Math.floor(n / 10);    // drop the last digit
  }

  return sum;
}
