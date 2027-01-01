/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var licenseKeyFormatting = function(s, k) {
    let value = s.split('-').join("").toUpperCase();
    let startNum = value.length%k;


    let start = 0;
    let result = [];
    result.push(value.slice(start, startNum))
    start = startNum;

    while (start < s.length) {
        result.push(value.slice(start, start+k));
        start += k;
    }
    return result.filter(value => value).join('-');




};