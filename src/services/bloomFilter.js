class BloomFilter {

    constructor(expectedItems = 100000, falsePositiveRate = 0.01) {
        this.size = Math.ceil(
            -(expectedItems * Math.log(falsePositiveRate)) / (Math.log(2) ** 2)
        );

        this.hashCount = Math.ceil((this.size / expectedItems) * Math.log(2));
        this.bitArray = new Uint8Array(Math.ceil(this.size / 8));
        this.isReady = false;
    }

    _hash1(str) {
        let hash = 2166136261;
        for (let i = 0, len = str.length; i < len; i++) {
            hash ^= str.charCodeAt(i);
            hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
        }
        return hash >>> 0; 
    }

    _hash2(str) {
        let hash = 5381;
        for (let i = 0, len = str.length; i < len; i++) {
            hash = ((hash << 5) + hash) + str.charCodeAt(i); // hash * 33 + c
        }
        return hash >>> 0; 
    }

    add(word) {
        const hashA = this._hash1(word);
        const hashB = this._hash2(word);

        for (let i = 0; i < this.hashCount; i++) {
            const combinedHash = (hashA + i * hashB) >>> 0;
            const bitIndex = combinedHash % this.size;

            const byteIndex = Math.floor(bitIndex / 8);
            const bitOffset = bitIndex % 8;

            this.bitArray[byteIndex] |= (1 << bitOffset);
        }
    }

    has(word) {
        if (!this.isReady) throw new Error("Bloom Filter is not populated yet.");

        const hashA = this._hash1(word);
        const hashB = this._hash2(word);

        for (let i = 0; i < this.hashCount; i++) {
            const combinedHash = (hashA + i * hashB) >>> 0;
            const bitIndex = combinedHash % this.size;

            const byteIndex = Math.floor(bitIndex / 8);
            const bitOffset = bitIndex % 8;

            if ((this.bitArray[byteIndex] & (1 << bitOffset)) === 0) {
                return false; 
            }
        }
        return true; 
    }

    build(wordArray) {
        console.time('[BloomFilter] Build Time');
        for (let i = 0, len = wordArray.length; i < len; i++) {
            this.add(wordArray[i]);
        }
        this.isReady = true;
        console.log(`...[BloomFilter] Ready. Allocated ${(this.bitArray.length / 1024).toFixed(2)} KB of memory.`);
        console.timeEnd('[BloomFilter] Build Time');
    }
}

module.exports = new BloomFilter();