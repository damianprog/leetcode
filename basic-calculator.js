/**
 * @param {string} s
 * @return {number}
 */

const addOrSubtract = function (num1, num2, operator) {
  let result = 0;

  if (operator === "+") {
    result = num1 + num2;
  } else {
    result = num1 - num2;
  }

  return result;
};

const calculate = function (s) {
  let result = 0;

  let temp = "";

  let currentOperator = "+";
  const operatorsStack = [];
  const numbersStack = [];

  for (let i = 0; i < s.length; i++) {
    if (s[i] >= "0" && s[i] <= "9") {
      temp += s[i];
    } else {
      if (temp !== "") {
        const currentNumber = Number(temp);
        temp = "";

        result = addOrSubtract(result, currentNumber, currentOperator);
      }

      if (s[i] === "+") {
        currentOperator = "+";
      } else if (s[i] === "-") {
        currentOperator = "-";
      } else if (s[i] === "(") {
        numbersStack.push(result);
        operatorsStack.push(currentOperator);
        currentOperator = "+";
        result = 0;
      } else if (s[i] === ")") {
        currentOperator = operatorsStack.pop();
        const previousResult = numbersStack.pop();

        result = addOrSubtract(previousResult, result, currentOperator);
      }
    }
  }

  if (temp !== "") {
    const currentNumber = Number(temp);
    temp = "";
    result = addOrSubtract(result, currentNumber, currentOperator);
  }

  return result;
};

// const s = "1 + 1";
// const s = " 2-1 + 2 ";
// const s = "-1 + 1";
const s = "(1+(4+5+2)-3)+(6+8)";
// const s = "1-(2+3)";
// const s = "    99  ";
// const s = "-(3)";
// const s = "-(-3)";
// const s = "(((-3)-3)))";
// const s = "3-(-2 - 4)";
// const s = "-2 - 4";
// const s = "(1+(4+5+2)-3)";
// const s = "1+(4+5+2)-3";
// const s = "4+5+2";

console.log(calculate(s));
