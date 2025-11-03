const test =
  "MMMSXXMASMMSAMXMSMSAAMXSXMAAMMMSAMASMSMXXMASAMXAMMXXAMMXXAMASMSMSASXSSSAXAMASAAMAMMMXMMMMMXMXAXMASX";

const findX = (string: string): number[] => {
  const indicesOfX: number[] = [];
  for (let i = 0; i < string.length; i++) {
    if (string[i] === "X") {
      indicesOfX.push(i);
    }
  }
  return indicesOfX;
};

const indicesX = findX(test);

const horizontalXMAS = (indicesX: number[]): number => {
  let total: number = 0;
  for (let i of indicesX) {
    if (
      (test[i + 1] === "M" && test[i + 2] === "A" && test[i + 3] === "S") ||
      (test[i - 1] === "M" && test[i - 2] === "A" && test[i - 3] === "S")
    ) {
      console.log("i", i);
      console.log(test[i], test[i + 1], test[i + 2], test[i + 3]);
      total = total + 1;
    }
  }

  return total;
};

console.log(horizontalXMAS(indicesX));
