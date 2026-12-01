/**
 * @param {number[]} people
 * @param {number} limit
 * @return {number}
 */
var numRescueBoats = function (people, limit) {

    let boatCount = 0;

    people.sort((a, b) => a - b);

    let left = 0;
    let right = people.length - 1;

    while (left <= right) {

        if (people[left] + people[right] <= limit) {
            left++;
        }

        right--;
        boatCount++;
    }

    return boatCount;

};
const people = [3, 5, 3, 4];
const limit = 5;


console.log(numRescueBoats(people, limit));
