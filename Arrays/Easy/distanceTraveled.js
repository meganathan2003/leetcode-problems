/**
 * @param {number} mainTank
 * @param {number} additionalTank
 * @return {number}
 */
var distanceTraveled = function (mainTank, additionalTank) {
    let distance = 0;

    while (mainTank > 0) {
        distance += 10;
        mainTank--;

        if (distance % 50 === 0 && additionalTank > 0) {
            additionalTank--;
            mainTank += 1;
        }
    };

    return distance;
};


const mainTank = 1;
const additionalTank = 2;

console.log(distanceTraveled(mainTank, additionalTank));
