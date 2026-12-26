var findPrimePairs = function (n) {
    let result = [];

    function isPrime(num) {
        if (num < 2) return false;

        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                return false;
            }
        }

        return true;
    }

    for (let i = 2; i <= n / 2; i++) {
        let j = n - i;

        if (isPrime(i) && isPrime(j)) {
            result.push([i, j]);
        }
    }

    return result;
};