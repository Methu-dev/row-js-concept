//* Grouping and Aggregating Data

// Scenario: Count every survey and group by response

//? input
const surveyResponses = [
  "A",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "D",
  "A",
  "C",
  "B",
  "A",
];

// const count = surveyResponses.reduce((table, response)=>{
//   if(table[response]){
//     table[response] = table[response] + 1;
//   }else{
//     table[response] = 1;
//   }
//   return table
// },{})
// console.log(count)

// solution 2
const count = surveyResponses.reduce((table , response)=>{
  table[response] = (table[response] || 0) + 1;
  return table
},{})
console.log(count)
//? Output
// { A: 5, C: 3, B: 5, D: 1 }


//* Grouping and Aggregating Data

// Scenario: You have a flat array of sales data, and you need to group the sales by category,
// calculating the total revenue and the number of items sold for each.

const sales = [
  { category: "Electronics", item: "Laptop", price: 1200, quantity: 1 },
  { category: "Books", item: "JS Basics", price: 30, quantity: 2 },
  { category: "Electronics", item: "Mouse", price: 25, quantity: 2 },
  { category: "Home", item: "Chair", price: 150, quantity: 1 },
  { category: "Books", item: "React Deep Dive", price: 50, quantity: 1 },
  { category: "Electronics", item: "Keyboard", price: 80, quantity: 1 },
];

const totalSale = sales.reduce((item, sale)=>{
  const {category, price, quantity} = sale;
  if(!item[category]){
    item[category] = {
      totalRevineu: 0,
      totalItems: 0,
    }
  }
  item[category].totalRevineu += price * quantity;
  item[category]. totalItems += quantity;
  return item;
}, {})

console.log(totalSale)

//? Output
// {
//   Electronics: {
//     totalRevenue: 1330,
//     itemCount: 4,
//   },
//   Books: {
//     totalRevenue: 110,
//     itemCount: 3,
//   },
//   Home: {
//     totalRevenue: 150,
//     itemCount: 1,
//   },
// };
