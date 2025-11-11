const orderingRuleTest = [
  [47, 53],
  [97, 13],
  [97, 61],
  [97, 47],
  [75, 29],
  [61, 13],
  [75, 53],
  [29, 13],
  [97, 29],
  [53, 29],
  [61, 53],
  [97, 53],
  [61, 29],
  [47, 13],
  [75, 47],
  [97, 75],
  [47, 61],
  [75, 61],
  [47, 29],
  [75, 13],
  [53, 13],
];

const updatesTest = [
  [75, 47, 61, 53, 29],
  [97, 61, 53, 29, 13],
  [75, 29, 13],
  [75, 97, 47, 61, 53],
  [61, 13, 29],
  [97, 13, 75, 29, 47],
];

const getLeftValues = (array: number[][]): number[] => {
  const values = array.map((tuple) => {
    return tuple[0];
  });
  return values;
};

const getRightValues = (array: number[][]): number[] => {
  const values = array.map((tuple) => {
    return tuple[1];
  });
  return values;
};

const sortingRule = [];

let leftValues = getLeftValues(orderingRuleTest);
let rightValues = getRightValues(orderingRuleTest);
let currentOrderingRules = orderingRuleTest;

const getSortingRule = () => {
  for (let i = 0; i < orderingRuleTest.length; i++) {
    if (leftValues.length === 1) {
      sortingRule.push(leftValues[0]);
      sortingRule.push(rightValues[0]); // ??
      return sortingRule;
    }
    const node = leftValues.find((x) => {
      return !rightValues.includes(x);
    });

    sortingRule.push(node);

    const orderingRuleWithoutNode = currentOrderingRules.filter((x) => {
      return x[0] !== node;
    });

    leftValues = getLeftValues(orderingRuleWithoutNode);
    rightValues = getRightValues(orderingRuleWithoutNode);
    currentOrderingRules = orderingRuleWithoutNode;
  }
  return sortingRule;
};

console.log(getSortingRule());
