class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;
        const countS1 = new Map(
            Array.from({ length: 26 }, (_, i) => [String.fromCharCode("a".charCodeAt(0) + i), 0]),
        );
        const countS2 = new Map(
            Array.from({ length: 26 }, (_, i) => [String.fromCharCode("a".charCodeAt(0) + i), 0]),
        );
        for (let i = 0; i < s1.length; i++) {
            countS1.set(s1[i], countS1.get(s1[i], 0) + 1);
            countS2.set(s2[i], countS2.get(s2[i], 0) + 1);
        }
        let matches = 0;
        for (const [key, value] of countS1) {
            if (countS2.get(key) === value) matches += 1;
        }
        let left = 0;
        for (let right = left + s1.length; right < s2.length + 1; right++) {
            if (matches === 26) return true;

            const rightChar = s2[right];
            countS2.set(rightChar, countS2.get(rightChar, 0) + 1);
            if (countS1.get(rightChar) === countS2.get(rightChar)) {
                matches += 1;
            } else if (countS1.get(rightChar) + 1 === countS2.get(rightChar)) {
                matches -= 1;
            }
            const leftChar = s2[left];
            countS2.set(leftChar, countS2.get(leftChar, 0) - 1);
            if (countS1.get(leftChar) === countS2.get(leftChar)) {
                matches += 1;
            } else if (countS1.get(leftChar) - 1 === countS2.get(leftChar)) {
                matches -= 1;
            }
            left += 1;
        }
        return matches === 26;
    }
}
