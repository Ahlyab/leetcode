/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function(nums) {
    let max = nums[0];
    let sum = 0;

    for(let i=0; i<nums.length; ++i) {
        sum += nums[i];
        if(nums[i] > max) {
            max = nums[i]
        }
    }

    return nums.length * max - sum;
};