/**
 * @param {number[][]} grid
 * @return {number}
 */

var surfaceArea = function (grid) {
    let n = grid.length;
    let totalArea = 0;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            let height = grid[i][j];

            if (height === 0) continue;

            // All 6 faces of the cubes
            totalArea += 2 + 4 * height;

            // Remove hidden faces between horizontal neighbours
            if (i > 0) {
                totalArea -= 2 * Math.min(height, grid[i - 1][j]);
            }

            if (j > 0) {
                totalArea -= 2 * Math.min(height, grid[i][j - 1]);
            }
        }
    }

    return totalArea;
};
