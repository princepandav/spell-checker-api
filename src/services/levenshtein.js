class LevenshteinService {
    constructor() {
        this.MAX_LENGTH = 100;
        this.v0 = new Uint8Array(this.MAX_LENGTH);
        this.v1 = new Uint8Array(this.MAX_LENGTH);
    }

    getDistance(word1, word2) {
        const len1 = word1.length;
        const len2 = word2.length;

        if (len1 === 0) return len2;
        if (len2 === 0) return len1;

        const maxLen1 = Math.min(len1, this.MAX_LENGTH - 1);
        const maxLen2 = Math.min(len2, this.MAX_LENGTH - 1);

        for (let i = 0; i <= maxLen2; i++) {
            this.v0[i] = i;
        }

        for (let i = 0; i < maxLen1; i++) {
            this.v1[0] = i + 1;
            const char1 = word1[i];

            for (let j = 0; j < maxLen2; j++) {
                const cost = char1 === word2[j] ? 0 : 1;
                
                this.v1[j + 1] = Math.min(
                    this.v1[j] + 1,             // Insertion
                    this.v0[j + 1] + 1,         // Deletion
                    this.v0[j] + cost           // Substitution
                );
            }

            for (let j = 0; j <= maxLen2; j++) {
                this.v0[j] = this.v1[j];
            }
        }

        return this.v0[maxLen2];
    }

    /**
     * Scans the dictionary to find the top closest valid words to the typo.
     * @param {string} typo - The misspelled word
     * @param {string[]} dictionaryArray - The full array of valid words
     * @param {number} returnCount - How many suggestions to return (e.g., 3)
     * @param {number} maxDistance - Pruning threshold (skip words too different)
     * @returns {string[]} Array of the closest words
     */
    
    getTopSuggestions(typo, dictionaryArray, returnCount = 3, maxDistance = 3) {
        const results = [];
        const typoLen = typo.length;

        for (let i = 0, len = dictionaryArray.length; i < len; i++) {
            const dictWord = dictionaryArray[i];
            
            if (Math.abs(typoLen - dictWord.length) > maxDistance) {
                continue;
            }

            const distance = this.getDistance(typo, dictWord);

            if (distance <= maxDistance) {
                results.push({ word: dictWord, distance });
            }
        }

        results.sort((a, b) => {
            if (a.distance === b.distance) {
                return a.word.localeCompare(b.word);
            }
            return a.distance - b.distance;
        });

        return results.slice(0, returnCount).map(item => item.word);
    }
}

module.exports = new LevenshteinService();