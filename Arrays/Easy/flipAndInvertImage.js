/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function (image) {

    let result = [];

    for (let i = 0; i < image.length; i++) {

        let pointer = 0;
        result[i] = [];

        for (let j = image[i].length - 1; j >= 0; j--) {

            result[i][pointer] = image[i][j]
            pointer++;
        }
    }

    //     now we implement the inveret
    for (let x = 0; x < result.length; x++) {
        
        for (let y = 0; y < result[x].length; y++) {

            if (result[x][y] === 0) {
                result[x][y] = 1
            }
            else {
                result[x][y] = 0
            }
        }

    }

    return result;

};

const image = [[1, 1, 0], [1, 0, 1], [0, 0, 0]];
console.log(flipAndInvertImage(image));
