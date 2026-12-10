/**
 * @param {string[]} details
 * @return {number}
 */
var countSeniors = function (details) {


    let seniorsCount = 0;
    // get the last two from the details arr and check

    for (let i = 0; i < details.length; i++) {
        let firsNumber = details[i][11];
        let secondNumber = details[i][12];

        if (firsNumber + secondNumber > 60) seniorsCount++;
    }
    return seniorsCount;



};

const details = ["7868190130M7522", "5303914400F9211", "9273338290F4010"];
console.log(countSeniors(details));
