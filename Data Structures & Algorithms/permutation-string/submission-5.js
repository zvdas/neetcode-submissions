class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        /**
         * since alphabets can be represented by ascii values, instead of using
         * a hashmap, an array can be used instead. the difference of ascii
         * values from that of 'a' provides an indexwise match to the 26 alphabets.
         * matches are updated for the letters that match the first n characters of
         * the lower number string (s1.length) and matches is calculated. the
         * sliding window technique is applied with two pointers, left at 0 and
         * right at s1.length and the matches is updated for the sliding windows
         * by checking the ascii values. at the right pointer, it is added and
         * at the left pointer, it is removed. if the value of matches is 26,
         * function returns true else false.
         */
        if (s1.length > s2.length) return false;
        const countS1 = Array(26).fill(0);
        const countS2 = Array(26).fill(0);
        for (let i = 0; i < s1.length; i++) {
            countS1[s1[i].charCodeAt(0) - "a".charCodeAt(0)] += 1;
            countS2[s2[i].charCodeAt(0) - "a".charCodeAt(0)] += 1;
        }
        let matches = 0;
        for (let i = 0; i < countS1.length; i++) {
            if (countS1[i] === countS2[i]) matches += 1;
        }
        let left = 0;
        for (let right = s1.length; right < s2.length; right++) {
            if (matches === 26) return true;

            const rightChar = s2[right].charCodeAt(0) - "a".charCodeAt(0);
            countS2[rightChar] += 1;
            if (countS1[rightChar] === countS2[rightChar]) {
                matches += 1;
            } else if (countS1[rightChar] + 1 === countS2[rightChar]) {
                matches -= 1;
            }

            const leftChar = s2[left].charCodeAt(0) - "a".charCodeAt(0);
            countS2[leftChar] -= 1;
            if (countS1[leftChar] === countS2[leftChar]) {
                matches += 1;
            } else if (countS1[leftChar] - 1 === countS2[leftChar]) {
                matches -= 1;
            }
            left += 1;
        }
        return matches === 26;
    }
}
