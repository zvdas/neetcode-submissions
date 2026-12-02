class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        /**
         * using the two pointer method with a sliding window, where the t is
         * added to a hashmap and a sliding window inside s is added to a hashmap
         * and if the characters in the sliding window is inside the hashmap, the
         * matches are updated in another variable. The length of the substring
         * is updated once all characters of the sliding window are present in the
         * hashmap. the leftmost character is removed from the sliding window if
         * not present in the hashmap and the variable is updated. the process is
         * reppeated until the variable length from the sliding window matches
         * the hashmap. the lowest length and the pointers at that length are used
         * to return the shortest substring.
         */
        if (t === "") return "";
        let result = [-1, -1];
        let resultLength = s.length + 1;
        const countT = new Map();
        const countS = new Map(); // sliding window
        let available = 0; // matches
        for (const char of t) {
            countT.set(char, (countT.get(char) ?? 0) + 1);
        }
        let left = 0;
        for (let right = 0; right < s.length; right++) {
            countS.set(s[right], (countS.get(s[right]) ?? 0) + 1);
            if (countT.has(s[right]) && countT.get(s[right]) === countS.get(s[right]))
                available += 1;

            while (available === countT.size) {
                if (right - left + 1 < resultLength) {
                    result = [left, right];
                    resultLength = right - left + 1;
                }
                countS.set(s[left], (countS.get(s[left]) ?? 0) - 1);
                if (countT.has(s[left]) && countS.get(s[left]) < countT.get(s[left]))
                    available -= 1;
                left += 1;
            }
        }
        left = result[0];
        const right = result[1];
        return resultLength === s.length + 1 ? "" : s.slice(left, right + 1);
    }
}
