/**
 * @param {number[]} prices
 * @param {number} money
 * @return {number}
 */
var buyChoco = function (prices, money) {

    prices.sort((a, b) => a - b);

    let totalPrice = prices[0] + prices[1];

    if (totalPrice <= money) {
        return money - totalPrice;
    }

    return money;
};