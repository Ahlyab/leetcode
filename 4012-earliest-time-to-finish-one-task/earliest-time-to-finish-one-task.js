/**
 * @param {number[][]} tasks
 * @return {number}
 */
var earliestTime = function(tasks) {
    let min = Number.POSITIVE_INFINITY;

    for(let task of tasks) {
        let value = task[0] + task[1];
        if(value < min) {
            min = value;
        }
    }
    return min;
};