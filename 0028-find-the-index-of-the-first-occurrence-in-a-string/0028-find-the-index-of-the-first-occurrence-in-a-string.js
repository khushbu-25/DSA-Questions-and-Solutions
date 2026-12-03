/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */

var strStr = function(haystack, needle) {
    for (let i = 0; i <= haystack.length - needle.length; i++) {

        let word = "";

        for (let j = i; j < i + needle.length; j++) {
            word = word + haystack[j];
        }

        if (word === needle) {
            return i;
        }
    }

    return -1;
};
