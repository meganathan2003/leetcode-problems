/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var circularGameLosers = function (n, k) {

    let received = new Set([1]);

    let current = 0;
    let turn = 1;

    while (true) {

        let steps = turn * k;

        current = (current + steps) % n;

        let friend = current + 1;

        if (received.has(friend)) {
            break;
        }

        received.add(friend);
        turn++;
    }

    let result = [];
    
    for (let i = 1; i <= n; i++) {
        if (!received.has(i)) {
            result.push(i);
        }
    }

    return result;

};