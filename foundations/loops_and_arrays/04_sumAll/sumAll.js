const sumAll = function (num1, num2) {
    let total = 0
    if (Number.isInteger(num1) && Number.isInteger(num2) && num1 > 0 && num2 > 0 && num1 < num2) {
        for (let sum = num1; sum <= num2; sum++) {
            total += sum;
        }
    } else if (Number.isInteger(num1) && Number.isInteger(num2) &&num1 > 0 && num2 > 0 && num2 < num1) {
        for (let sum = num2; sum <= num1; sum++) {
            total += sum;
        }
    }
    else {
        total = "ERROR"
    }
    return total
};

sumAll(2, 4)
sumAll(1, 4000)
sumAll(123, 1)
sumAll(-10, 4)
sumAll(2.5, 4)
sumAll(10, "90")
sumAll(10, [90, 1])
// Do not edit below this line
module.exports = sumAll;
