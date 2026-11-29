/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
var mostCommonWord = function(paragraph, banned) {
    

	const bannedWord = banned[0];
	const words = paragraph.toLowerCase()..replace(/[.,!?;:]/g, "").split(/\s+/);

	const wordCount = new Map();


	for(const word of words){
		wordCount.set(word,(wordCount.get(word) ?? 0) + 1);
	}


	const sortedMap = new Map([...wordCount.entries((a,b) => b[1] - a[1])]);

	for(const word : sortedMap){
		if(word !== bannedWord) return word.toLowerCase();
	}

	return words;

};

const paragraph = "Bob hit a ball, the hit BALL flew far after it was hit.";
const banned = ["hit"];
console.log(mostCommonWord(paragraph,banned));