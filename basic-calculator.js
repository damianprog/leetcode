/**
 * @param {string} s
 * @return {number}
 */
const calculate = function (s) {
  let result = 0;

  let temp = "";

  const operatorsStack = [];

  for (let i = 0; i < s.length; i++) {
    if (s[i] >= "0" && s[i] < "9") {
      temp += s[i];
    } else {
      if (operatorsStack.length !== 0 && temp !== "") {
        const currentOperator = operatorsStack.pop();
        const currentNumber = Number(temp);
        temp = "";

        if (currentOperator === "+") {
          result += currentNumber;
        } else if (currentOperator === "-") {
          result -= currentNumber;
        }
      }

      if (s[i] === "+") {
        operatorsStack.push("+");
      } else if (s[i] === "-") {
        operatorsStack.push("-");
      } else if (s[i] === " ") {
      } else if (s[i] === "(") {
      } else if (s[i] === ")") {
      }
    }
  }

  if (operatorsStack.length !== 0 && temp !== "") {
    const currentOperator = operatorsStack.pop();
    const currentNumber = Number(temp);
    temp = "";

    if (currentOperator === "+") {
      result += currentNumber;
    } else if (currentOperator === "-") {
      result -= currentNumber;
    }
  }
};
