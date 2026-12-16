class Calculator {

    initalValue;

    constructor(value) {
        this.initalValue = value;
    }

    add(value) {
        this.initalValue += value;
        return this;
    }

    subtract(value) {
        this.initalValue -= value;
        return this;
    }

    multiply(value) {
        this.initalValue *= value;
        return this;
    }

    divide(value) {
        if (value === 0) {
            throw new Error("Division by zero is not allowed");
        }

        this.initalValue /= value;
        return this;
    }

    power(value) {
        this.initalValue **= value;
        return this;
    }

    getResult() {
        return this.initalValue;
    }
}