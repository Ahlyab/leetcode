/**
 * @param {string} s
 * @return {number}
 */
var countAsterisks = function(s) {
    const result = s.replace(/\|[^|]*\|/gm, "");
    console.log(result);
    console.log("result : ", result.match(/\*/g)?.length )
    return result.match(/\*/g)?.length ?? 0;
};