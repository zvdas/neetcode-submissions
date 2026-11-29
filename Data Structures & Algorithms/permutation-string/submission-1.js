class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        /**
         * save s1 as a hashmap and the first s1 number of characters of s2
         * as a hashmap. use the sliding window technique with two pointers
         * one at the first element and second at the first + length of s1
         * element. As the sliding window moves from left to right, create the
         * hashmaps of the sliding windows and check them against the s1 hashma
         * if they match return true. as the sliding window updates, remove the
         * leftmost character from the hashmap and add the rightmost character
         * to the hashmap.
         */
        const mapS1 = new Map(
            Array.from({ length: 26 }, (_, i) => [String.fromCharCode("a".charCodeAt(0) + i), 0]),
        );
        const mapS2 = new Map(
            Array.from({ length: 26 }, (_, i) => [String.fromCharCode("a".charCodeAt(0) + i), 0]),
        );
        for (let i = 0; i < s1.length; i++) {
            mapS1.set(s1[i], mapS1.get(s1[i], 0) + 1);
            mapS2.set(s2[i], mapS2.get(s2[i], 0) + 1);
        }
        if (this.checkMaps(mapS1, mapS2)) return true;
        let left = 0;
        for (let right = left + s1.length; right < s2.length + 1; right++) {
            if (this.checkMaps(mapS1, mapS2)) return true;
            mapS2.set(s2[left], mapS2.get(s2[left], 0) - 1);
            mapS2.set(s2[right], mapS2.get(s2[right], 0) + 1);
            left += 1;
        }
        return false;
    }

    checkMaps(map1, map2) {
        for (const [index, value] of map1) {
            if (map2.get(index) !== value) return false;
        }
        return true;
    }
}
