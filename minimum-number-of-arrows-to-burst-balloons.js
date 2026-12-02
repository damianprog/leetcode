/**
 * @param {number[][]} points
 * @return {number}
 */
const findMinArrowShots = function (points) {
  points.sort((a, b) => a[0] - b[0]);

  let arrows = 0;
  let currentInterval = points[0];

  for (let i = 1; i < points.length; i++) {
    if (currentInterval[1] < points[i][0]) {
      arrows++;
    }

    if (
      currentInterval[1] < points[i][0] ||
      currentInterval[1] > points[i][1]
    ) {
      currentInterval = points[i];
    }
  }

  arrows++;

  return arrows;
};

// const balloons = [
//   [1, 6],
//   [4, 8],
//   [6, 7],
//   [16, 18],
//   [17, 20],
// ];

// const balloons = [
//   [10, 16],
//   [2, 8],
//   [1, 6],
//   [7, 12],
// ];

// const balloons = [
//   [1, 2],
//   [3, 4],
//   [5, 6],
//   [7, 8],
// ];

const balloons = [
  [3, 9],
  [7, 12],
  [3, 8],
  [6, 8],
  [9, 10],
  [2, 9],
  [0, 9],
  [3, 9],
  [0, 6],
  [2, 8],
];

console.log(findMinArrowShots(balloons));
