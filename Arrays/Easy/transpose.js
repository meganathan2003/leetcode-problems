/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var transpose = function (matrix) {

    //  swtich the matrix to row to column
    let columMatrix = [];


    for (let i = 0; i < matrix[0].length; i++) {

        let newRow = [];

        for (let j = 0; j < matrix.length; j++) {
            newRow.push(matrix[j][i]);
        }

        columMatrix.push(newRow);

    }

    return columMatrix;

};

const matrix = [[1, 2, 3], [4, 5, 6]];
console.log(transpose(matrix));
