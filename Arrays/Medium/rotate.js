/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function (matrix) {

    //[ [1,2,3],
    // [ 4,5,6],
    // [7,8,9] ]

    let n = matrix.length;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {

            // first tranpose pananum matrix ah
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]]; // we are change the value in diagonally
        }
    }


    // we have to reverse the array
    for (let x = 0; x < n; x++) {
        matrix[x].reverse();
    }
};
let matrix = [[1, 2], [3, 4]];

rotate(matrix);

console.log(matrix);
