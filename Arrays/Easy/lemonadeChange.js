/**
 * @param {number[]} bills
 * @return {boolean}
 */
var lemonadeChange = function (bills) {

    let five = 0;
    let ten = 0;

    for (let bill of bills) {

        if (bill === 5) {
            five += 1;
        }
        else if (bill === 10) {

            if (five >= 1) {
                five -= 1;
                ten += 1;
            }
            else return false;

        }
        else if (bill === 20) {

            if (five >= 1 && ten >= 1) {
                five -= 1;
                ten -= 1;
            }

            // This is second option for if we dont have 10 ruppes change so give 3 fives
            else if (five >= 3) {
                five = five - 3;
            }
            else {
                return false;
            }

        }
    }

    return true;

};