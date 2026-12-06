/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function (matrix) {

    const ans = [];


    for (let i = 0; i < matrix.length; i++) {

        let edgeCount = 0;

        for (let j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] === 1) edgeCount++;
        }
        ans[i] = edgeCount;
    }

    return ans;

};
const matrix = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
console.log(findDegrees(matrix));
