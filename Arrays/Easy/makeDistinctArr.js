

function distinctArray(nums) {

    let set = new Set();


    for (let i = 0; i < nums.length; i++) {
        let strNum = String(nums[i]);

        for (const str of strNum) {
            set.add(Number(str));
        }
    }
    return [...set].sort((a, b) => b - a);

}

console.log(distinctArray([131, 11, 48]));
