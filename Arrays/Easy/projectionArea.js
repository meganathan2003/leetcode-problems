/**
 * @param {number[][]} grid
 * @return {number}
 */
var projectionArea = function (grid) {

    let top = 0;
    let front = 0;
    let side = 0;


    let n = grid.length;


    for (let i = 0; i < n; i++) {

        let rowMax = 0;
        let colMax = 0;

        for (let j = 0; j < n; j++) {

            if (grid[i][j] > 0) {
                top++;
            }


            //set the max value in row
            rowMax = Math.max(rowMax, grid[i][j]);

            // set the same for colum
            colMax = Math.max(colMax, grid[j][i]);
        }

        side += rowMax;
        front += colMax;
    }

    return front + side + top;
};