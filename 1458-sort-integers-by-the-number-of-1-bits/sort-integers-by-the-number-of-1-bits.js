/**
 * @param {number[]} arr
 * @return {number[]}
 */
var sortByBits = function(arr) {
    arr.sort((a,b) => a-b);
    arr.sort((a,b) => countBits(a.toString(2)) - countBits(b.toString(2))) ;
   
    return arr;
};

function countBits(strNum) {
    let count = 0
    for(let c of strNum) {
        if(c==1){
            ++count;
        }
    }
    return count;
}