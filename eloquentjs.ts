/*Write a program that creates a string that represents an 8×8 grid, using newline characters to separate lines. At each position of the grid there is either a space or a "#" character. The characters should form a chessboard.*/
//

const width = 9;
const height = 9;
const innerSquareLength = 3;
let string = "";

const findCenterChar = (width, height) => {
  const centerChar = Math.floor((width * height) / 2);
  return centerChar;
};

const centerChar = findCenterChar(width, height);
console.log(centerChar);

const getCornersIndexes = (width, innerSquareLength, centerChar) => {
  const step = Math.floor(innerSquareLength / 2);
  const topLeft = centerChar - (width + step);
  const topRight = centerChar - (width - step);
  const bottomLeft = centerChar + (width - step);
  const bottomRight = centerChar + (width + step);

  return { topLeft, topRight, bottomLeft, bottomRight };
};

const getCoordinates = (index, width, height) => {
  const y = Math.floor(height - index / width);
  const x = Math.floor(index % width);

  return { x, y };
};

const { topLeft, topRight, bottomLeft, bottomRight } = getCornersIndexes(
  width,
  innerSquareLength,
  centerChar
);

const coordinatesTopLeft = getCoordinates(topLeft, width, height);
const coordinatesBottomLeft = getCoordinates(bottomLeft, width, height);
const coordinatesTopRight = getCoordinates(topRight, width, height);
const coordinatesBottomRight = getCoordinates(bottomRight, width, height);

console.log(
  "coordinatesTopLeft: ",
  coordinatesTopLeft,
  "coordinatesBottomLeft:",
  coordinatesBottomLeft,
  "coordinatesTopRight:",
  coordinatesTopRight,
  "coordinatesBottomRight:",
  coordinatesBottomRight
);

function isColliding(
  index,
  {
    coordinatesTopLeft,
    coordinatesBottomLeft,
    coordinatesTopRight,
    coordinatesBottomRight,
  }
) {
  if (
    index.x >= coordinatesTopLeft.x &&
    index.x <= coordinatesTopRight.x &&
    index.y >= coordinatesBottomLeft.y &&
    index.y <= coordinatesTopLeft.y
  ) {
    return true;
  } else return false;
}

for (let i = 0; i < height * width; i++) {
  const isEvenRow = Math.floor(i / width) % 2 === 0;
  const isWidthEven = width % 2 === 0;

  const indexCoordinates = getCoordinates(i, width, height);

  const isIInSquare = isColliding(indexCoordinates, {
    coordinatesTopLeft,
    coordinatesBottomLeft,
    coordinatesTopRight,
    coordinatesBottomRight,
  });

  if (i !== 0 && i % width === 0) {
    string = string + "\n";
  } else if (isIInSquare) {
    string = string + " ";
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
