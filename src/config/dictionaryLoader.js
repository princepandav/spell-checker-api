const fs = require('fs');
const path = require('path');
const readline = require('readline');

class DictionaryLoader {
    constructor() {
        this.wordSet = new Set(); 
        this.wordArray = [];    
        this.isLoaded = false;
    }

    async load(csvFilePath = '../../data/dictionary.csv') {
        if (this.isLoaded) return;

        const absolutePath = path.resolve(__dirname, csvFilePath);
        
        if (!fs.existsSync(absolutePath)) {
            throw new Error(`[DictionaryLoader] Critical Error: Dictionary file not found at ${absolutePath}`);
        }

        console.time('[DictionaryLoader] Startup Load Time');
        
        const fileStream = fs.createReadStream(absolutePath);
        
        const rl = readline.createInterface({
            input: fileStream,
            crlfDelay: Infinity 
        });

        let isFirstLine = true;
        let wordColumnIndex = -1;

        try {
            for await (const line of rl) {
                const columns = line.split(',');

                if (isFirstLine) {
                    wordColumnIndex = columns.findIndex(col => col.trim().toLowerCase() === 'word');
                    
                    if (wordColumnIndex === -1) {
                        throw new Error("[DictionaryLoader] Invalid CSV format: 'word' column missing in header.");
                    }
                    isFirstLine = false;
                    continue;
                }

                if (wordColumnIndex !== -1 && columns[wordColumnIndex]) {
                    const word = columns[wordColumnIndex].trim().toLowerCase();
                    
                    if (word && !this.wordSet.has(word)) {
                        this.wordSet.add(word);
                        this.wordArray.push(word);
                    }
                }
            }

            this.isLoaded = true;
            console.log(`\n...[DictionaryLoader] Success: ${this.wordSet.size.toLocaleString()} words loaded into memory.`);
            console.timeEnd('[DictionaryLoader] Startup Load Time');

        } catch (error) {
            console.error('[DictionaryLoader] Failed to parse dictionary file:', error);
            throw error; 
        }
    }

    isValidWord(word) {
        if (!this.isLoaded) throw new Error("Dictionary not loaded yet.");
        return this.wordSet.has(word.toLowerCase().trim());
    }

    getDictionaryArray() {
        if (!this.isLoaded) throw new Error("Dictionary not loaded yet.");
        return this.wordArray;
    }
}

module.exports = new DictionaryLoader();