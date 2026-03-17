function calculateTotal(...numbers) {

    numbers.forEach(num => {
        if (typeof num !== "number") {
            throw new TypeError("Invalid input: All arguments must be numbers");
        }
    });

    return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(calculateTotal(100, 200, 300, 300));