/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
var sortPeople = function(names, heights) {
    let map = {}

    for(let i=0; i<names.length; ++i) {
        map[heights[i]] = names[i];
    }
    heights.sort((a,b) => b-a);
    let result = []
    for(let i=0; i<names.length; ++i) {
        result.push(map[heights[i]]) 
    }

    return result;
};