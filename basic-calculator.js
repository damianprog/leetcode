/**
 * @param {string} s
 * @return {number}
 */
const calculate = function (s) {
  let result = 0;

  let temp = "";

  const operatorsStack = [];
  const numbersStack = [];

  for (let i = 0; i < s.length; i++) {
    if (s[i] >= "0" && s[i] <= "9") {
      temp += s[i];
    } else {
      if (temp !== "") {
        const currentOperator = operatorsStack.pop();
        const currentNumber = Number(temp);
        temp = "";
        if (!currentOperator || currentOperator === "+") {
          result += currentNumber;
        } else if (currentOperator === "-") {
          result -= currentNumber;
        }
      }

      if (s[i] === "+") {
        operatorsStack.push("+");
      } else if (s[i] === "-") {
        if (operatorsStack[operatorsStack.length - 1] === null) {
          operatorsStack.pop();
        }
        operatorsStack.push("-");
      } else if (s[i] === " ") {
      } else if (s[i] === "(") {
        numbersStack.push(result);
        result = 0;
        operatorsStack.push(null);
      } else if (s[i] === ")") {
        currentOperator = operatorsStack.pop();
        currentNumber = result;

        if (!currentOperator || currentOperator === "+") {
          result = numbersStack.pop() + currentNumber;
        } else if (currentOperator === "-") {
          result = numbersStack.pop() - currentNumber;
        }
      }
    }
  }

  if (temp !== "") {
    const currentOperator = operatorsStack.pop();
    const currentNumber = Number(temp);
    temp = "";
    if (!currentOperator || currentOperator === "+") {
      result += currentNumber;
    } else if (currentOperator === "-") {
      result -= currentNumber;
    }
  }

  return result;
};

// const s = "1 + 1";
// const s = " 2-1 + 2 ";
// const s = "-1 + 1";
// const s = "(1+(4+5+2)-3)+(6+8)";
// const s = "1-(2+3)";
// const s = "    99  ";
// const s = "-(3)";
// const s = "-(-3)";
const s = "(((-3)-3)))";

console.log(calculate(s));
