/**
 * @param {number} num
 * @return {boolean}
 */
var isSameAfterReversals = function(num) {
    const reversed1 = parseInt([...num.toString()].reverse().join(""));
    const reversed2 = parseInt([...reversed1.toString()].reverse().join(""))
    return num === reversed2;
};