function fact(num) {  // 2

    if (num !== 0) {
        return num * fact(num - 1); // 2 * 1
    }
    else {
        return 1;

    }
};


let result = fact(2);
console.log(result);


function test(num) {
    console.log("Entering:", num);

    if (num === 0) {
        console.log("Returning: 1");
        return 1;
    }

    let result = num * test(num - 1);

    console.log("Returning:", result);

    return result;
}

test(2);