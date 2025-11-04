const num = [20,22,[3, 4,[13,12,[14, 34,[33,45,[32,54,[34,56]]]]]]];
const nestedArr = num.flat(Infinity);
// console.log(nestedArr)

const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];

const filterTag = [...new Set(tagsFromPosts.flat())]
console.log(filterTag)