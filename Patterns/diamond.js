function printDiamond(n) {

    // first print the first half
    for (let i = 1; i <= n; i++) {

        let spaces = "";

        for (let j = 0; j < n - i; j++) {
            spaces += " ";
        }

        let stars = "";

        for (let j = 1; j <= i; j++) {
            stars += "* ";
        }

        console.log(spaces + stars);
    }


    // print the second half diamond
    for (let i = n - 1; i >= 1; i--) { // 3 - 1 = 2
        let spaces = "";

        for (let j = 0; j < n - i; j++) {
            spaces += " ";
        }

        let stars = "";

        for (let j = 1; j <= i; j++) {
            stars += "* ";
        }

        console.log(spaces + stars);
    }
}
printDiamond(3);