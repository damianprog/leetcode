const simplifyPath = function (path) {
  const directories = path.split("/");

  const simplifiedPathDirectories = [];

  for (directory of directories) {
    if (directory === "..") {
      simplifiedPathDirectories.pop();
    } else if (directory !== "" && directory !== ".") {
      simplifiedPathDirectories.push(directory);
    }
  }

  return `/${simplifiedPathDirectories.join("/")}`;
};

// const path = "/home/";
// const path = "/home//foo/";
// const path = "/home/user/Documents/../Pictures";
const path = "/../";

console.log(simplifyPath(path));
