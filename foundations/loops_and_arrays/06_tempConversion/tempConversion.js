const convertToCelsius = function (fah) {
  let answer = Number(((fah - 32) * 5 / 9).toFixed(1))
  if (answer == 0) {
    answer = 0
  } else {
    answer
  }
  return answer
};

const convertToFahrenheit = function (cel) {
  let answer = Number( ((cel * 9 / 5) + 32).toFixed(1))
   if (answer == 0) {
    answer = 0
  } else {
    answer
  }
  return answer
};

convertToCelsius(32)
convertToCelsius(100)
convertToCelsius(-100)

convertToFahrenheit(0)
convertToFahrenheit(73.2)
convertToFahrenheit(-10)
// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
//  Fah =(celsius * 9/5) + 32
//  Cel = (fahrenheit - 32) * 5/9