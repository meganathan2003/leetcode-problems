/**
 * @param {string} s
 * @param {character} c
 * @return {number[]}
 */
var shortestToChar = function (s, c) {


    let answers = [];

    for (let i = 0; i < s.length; i++) {

        let minimumDistance = Infinity; // set the largest number for compare 

        for (let j = 0; j < s.length; j++) {

            if (s[j] === c) {

                let distance = Math.abs(i - j);
                if (distance < minimumDistance) { 
                    minimumDistance = distance;
                }
            }
        }

        answers.push(minimumDistance);

    }

    return answers;

};

const s = "loveleetcode";
const c = "e";