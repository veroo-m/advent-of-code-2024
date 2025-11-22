/*Write a program that creates a string that represents an 8×8 grid, using newline characters to separate lines. At each position of the grid there is either a space or a "#" character. The characters should form a chessboard.*/
//

const width = 9;
const height = 9;
const innerSquareLength = 3;
let string = "";

const findCenterCharCoordinates = (width, height) => {
  const x = Math.floor(width / 2);
  const y = Math.floor(height / 2);
  return { x, y };
};

const centerChar = findCenterCharCoordinates(width, height);
console.log(centerChar);

const getSquareCoordinates = (innerSquareLength, centerChar, width) => {
  const step = Math.floor(innerSquareLength / 2);
  let coordinates = [];

  for (let x = 0; x < innerSquareLength; x++) {
    if (x < step) {
      for (let y = 0; y < innerSquareLength; y++) {
        if (y < step) {
          const x = centerChar.x - 1;
          const y = centerChar.y - 1;
          coordinates.push({ x: x, y: y });
        } else {
          const x = centerChar.x + 1;
          const y = centerChar.y - 1;

          coordinates.push({ x: x, y: y });
        }
      }
    } else {
      for (let y = 0; y < innerSquareLength; y++) {
        if (y > step) {
          const x = centerChar.x + 1;
          const y = centerChar.y + 1;
          coordinates.push({ x: x, y: y });
        } else {
          const x = centerChar.x - 1;
          const y = centerChar.y + 1;

          coordinates.push({ x: x, y: y });
        }
      }
    }
  }

  return coordinates;
};

console.log(
  "coordinates: ",
  getSquareCoordinates(innerSquareLength, centerChar, width)
);

for (let i = 0; i < height * width; i++) {
  const isEvenRow = Math.floor(i / width) % 2 === 0;
  const isWidthEven = width % 2 === 0;
  if (i !== 0 && i % width === 0) {
    string = string + "\n";
  } else if (i % 2 === 0) {
    string = isEvenRow && isWidthEven ? string + "-" : string + "#";
  } else {
    string = isEvenRow && isWidthEven ? string + "#" : string + "-";
  }
}

console.log(string);

//const min = (arg0, arg1) => {
//  console.log(arg0);
//  console.log(arg1);
//  return Math.min(arg0, arg1);
//};
//
//const isEven = (arg0) => {
//  return arg0 % 2 === 0;
//};

//const list = [2, 4, 5, 2, 3, 4];
//const counts = {};
//
//list.forEach((item) => {
//  if (!counts[item]) {
//    counts[item] = 1;
//  } else {
//    counts[item] = counts[item] + 1;
//  }
//});
//
//console.log(counts);
//
//const counts2 = list.reduce((acc, item) => {
//  return {
//    ...acc,
//    [item]: acc[item] ? acc[item] + 1 : 1,
//  };
//}, {});
//console.log(counts2);
//
//const counts3 = list.reduce((acc, item) => {
//  acc[item] = acc[item] ? acc[item] + 1 : 1;
//  return acc;
//}, {});
//console.log(counts3);
