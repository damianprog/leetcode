/**
 * @param {string} s
 * @return {number}
 */
const calculate = function (s) {
  let result = 0;

  let temp = "";

  let currentOperator = null;

  for (let i = 0; i < s.length; i++) {
    if (s[i] >= "0" && s[i] <= "9") {
      temp += s[i];
    } else {
      if (temp !== "") {
        const currentNumber = Number(temp);
        temp = "";
        if (!currentOperator || currentOperator === "+") {
          result += currentNumber;
        } else if (currentOperator === "-") {
          result -= currentNumber;
        }
      }

      if (s[i] === "+") {
        currentOperator = "+";
      } else if (s[i] === "-") {
        currentOperator = "-";
      } else if (s[i] === " ") {
      } else if (s[i] === "(") {
        let j = i + 1;

        let innerParenthesesOpenedCount = 0;

        while (true) {
          if (s[j] === ")" && innerParenthesesOpenedCount === 0) {
            const parenthesesResult = calculate(s.substring(i + 1, j));
            if (!currentOperator || currentOperator === "+") {
              result += parenthesesResult;
            } else if (currentOperator === "-") {
              result -= parenthesesResult;
            }

            i = j;
            break;
          } else if (s[j] === ")") {
            innerParenthesesOpenedCount--;
          } else if (s[j] === "(") {
            innerParenthesesOpenedCount++;
          }
          j++;
        }
      } else if (s[i] === ")") {
        //   currentOperator = operatorsStack.pop();
        //   currentNumber = result;
        //   if (!currentOperator || currentOperator === "+") {
        //     result = numbersStack.pop() + currentNumber;
        //   } else if (currentOperator === "-") {
        //     result = numbersStack.pop() - currentNumber;
        //   }
        // }
      }
    }
  }

  if (temp !== "") {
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
