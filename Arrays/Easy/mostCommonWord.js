
/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
var mostCommonWord = function (paragraph, banned) {

    const bannedSet = new Set(banned);

    const words = paragraph
        .toLowerCase()
        .match(/[a-z]+/g);

    const wordCount = new Map();

    let maxCount = 0;
    let result = "";

    for (const word of words) {

        if (bannedSet.has(word)) {
            continue;
        }

        const count = (wordCount.get(word) ?? 0) + 1;

        wordCount.set(word, count);

        if (count > maxCount) {
            maxCount = count;
            result = word;
        }
    }

    return result;
};
