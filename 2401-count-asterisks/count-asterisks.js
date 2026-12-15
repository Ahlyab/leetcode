/**
 * @param {string} s
 * @return {number}
 */
var countAsterisks = (s) => s.replace(/\|[^|]*\|/gm, "").match(/\*/g)?.length ?? 0;