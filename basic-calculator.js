/**
 * @param {string} s
 * @return {number}
 */
const calculate = function (s) {
  let result = 0;

  let temp = "";

  for (let i = 0; i < s.length; i++) {
    if (s[i] >= "0" && s[i] < "9") {
      temp += s[i];
    } else {
      if (s[i] === "+") {
      } else if (s[i] === "-") {
      } else if (s[i] === " ") {
      } else if (s[i] === "(") {
      } else if (s[i] === ")") {
      }
    }
  }
};
