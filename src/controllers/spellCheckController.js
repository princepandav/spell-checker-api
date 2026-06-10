const bloomFilter = require('../services/bloomFilter');
const levenshteinService = require('../services/levenshtein');
const dictionaryLoader = require('../config/dictionaryLoader');

exports.checkText = (req, res) => {
    const startTime = performance.now();
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid input. Please provide a "text" string in the JSON body.'
        });
    }

    const words = text.match(/[a-zA-Z]+/g) || [];
    const misspellings = [];
    const processedWords = new Set(); 

    const dictionaryArray = dictionaryLoader.getDictionaryArray();

    for (let i = 0; i < words.length; i++) {
        const originalWord = words[i];
        const lowerWord = originalWord.toLowerCase();

        if (processedWords.has(lowerWord)) continue;
        processedWords.add(lowerWord);

        let isCorrect = false;

        if (bloomFilter.has(lowerWord)) {
            if (dictionaryLoader.isValidWord(lowerWord)) {
                isCorrect = true;
            }
        }

        if (!isCorrect) {
            const suggestions = levenshteinService.getTopSuggestions(
                lowerWord, 
                dictionaryArray, 
                3, 
                3
            );

            misspellings.push({
                word: originalWord,
                suggestions: suggestions
            });
        }
    }

    const endTime = performance.now();

    return res.status(200).json({
        status: 'success',
        originalText: text,
        misspellings: misspellings,
        metrics: {
            wordsChecked: words.length,
            errorsFound: misspellings.length,
            processingTimeMs: parseFloat((endTime - startTime).toFixed(2))
        }
    });
};