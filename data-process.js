//? Input
// const rawApiData = [
//   {
//     id: "p-001",
//     productName: "Quantum Laptop",
//     category: "Electronics",
//     price: 1200,
//     rating: 4.8,
//     stock: 15,
//   },
//   {
//     id: "p-002",
//     productName: "The Art of Code",
//     category: "Books",
//     price: 45,
//     rating: 4.5,
//     stock: 100,
//   },
//   {
//     id: "p-003",
//     productName: "Cyber Hoodie",
//     category: "Clothing",
//     price: 80,
//     rating: 4.7,
//     stock: 50,
//   },
//   {
//     id: "p-004",
//     productName: "4K Drone",
//     category: "Electronics",
//     price: 650,
//     rating: 4.3,
//     stock: 20,
//   },
//   {
//     id: "p-005",
//     productName: "Basic JavaScript",
//     category: "Books",
//     price: 25,
//     rating: 3.8,
//     stock: 200,
//   },
//   {
//     id: "p-006",
//     productName: "Smart Watch",
//     category: "Electronics",
//     price: 250,
//     rating: 4.7,
//     stock: 70,
//   },
//   {
//     id: "p-007",
//     productName: "Classic T-Shirt",
//     category: "Clothing",
//     price: 30,
//     rating: 4.2,
//     stock: 300,
//   },
//   {
//     id: "p-008",
//     productName: "Design Patterns",
//     category: "Books",
//     price: 55,
//     rating: 4.9,
//     stock: 80,
//   },
//   {
//     id: "p-009",
//     productName: "VR Headset",
//     category: "Electronics",
//     price: 400,
//     rating: 4.6,
//     stock: 30,
//   },
//   {
//     id: "p-010",
//     productName: "USB-C Cable",
//     category: "Electronics",
//     price: 15,
//     rating: 4.0,
//     stock: 500,
//   },
//   {
//     id: "p-011",
//     productName: "Noise-Cancelling Headphones",
//     category: "Electronics",
//     price: 300,
//     rating: 4.7,
//     stock: 40,
//   },
//   {
//     id: "p-012",
//     productName: "Algorithms Explained",
//     category: "Books",
//     price: 50,
//     rating: 4.5,
//     stock: 60,
//   },
// ];

//? Output => [{ name: "Phone" }, { name: "Smart Watch" }]

//* Process
//TODO Filter => Electronics
//TODO Sort by => Rating
//TODO Slice => first 3 (top 3)
//TODO Map => transform object shape to { name : "Name"}

// const topElectronicProducts = rawApiData
//   .filter((item) => item.category === "Electronics")
//   .sort((a, b) => b.rating - a.rating)
//   .slice(0, 3)
//   .map((item) => {
//     return { name: item.productName };
//   });

// console.log(topElectronicProducts);


const products = [
  {
    id: "p-001",
    productName: "Quantum Laptop",
    category: "Electronics",
    price: 1200,
    rating: 4.8,
    stock: 15,
  },
  {
    id: "p-002",
    productName: "AeroSmart Wireless Headphones",
    category: "Electronics",
    price: 180,
    rating: 4.5,
    stock: 32,
  },
  {
    id: "p-003",
    productName: "EcoHome Blender",
    category: "Home Appliances",
    price: 95,
    rating: 4.2,
    stock: 20,
  },
  {
    id: "p-004",
    productName: "Quantum Laptop",
    category: "Electronics",
    price: 1150,
    rating: 4.7,
    stock: 12,
  },
  {
    id: "p-005",
    productName: 'SmartVision TV 55"',
    category: "Electronics",
    price: 720,
    rating: 4.4,
    stock: 10,
  },
  {
    id: "p-006",
    productName: "ErgoPro Office Chair",
    category: "Furniture",
    price: 260,
    rating: 4.6,
    stock: 25,
  },
  {
    id: "p-007",
    productName: "AeroSmart Wireless Headphones",
    category: "Electronics",
    price: 190,
    rating: 4.3,
    stock: 18,
  },
  {
    id: "p-008",
    productName: "AquaPure Water Filter",
    category: "Home Appliances",
    price: 150,
    rating: 4.1,
    stock: 30,
  },
  {
    id: "p-009",
    productName: "ComfyRest Mattress",
    category: "Furniture",
    price: 500,
    rating: 4.9,
    stock: 8,
  },
  {
    id: "p-010",
    productName: "Quantum Laptop",
    category: "Electronics",
    price: 1250,
    rating: 4.9,
    stock: 20,
  },
  {
    id: "p-011",
    productName: "Speedster Electric Scooter",
    category: "Automobile",
    price: 850,
    rating: 4.4,
    stock: 14,
  },
  {
    id: "p-012",
    productName: "EcoHome Blender",
    category: "Home Appliances",
    price: 100,
    rating: 4.3,
    stock: 22,
  },
  {
    id: "p-013",
    productName: "Lumina Table Lamp",
    category: "Home Decor",
    price: 60,
    rating: 4.6,
    stock: 35,
  },
  {
    id: "p-014",
    productName: "FitTrack Smart Watch",
    category: "Electronics",
    price: 210,
    rating: 4.5,
    stock: 28,
  },
  {
    id: "p-015",
    productName: "ComfyRest Mattress",
    category: "Furniture",
    price: 520,
    rating: 4.8,
    stock: 7,
  },
  {
    id: "p-016",
    productName: "AirFlow Ceiling Fan",
    category: "Home Appliances",
    price: 85,
    rating: 4.2,
    stock: 40,
  },
  {
    id: "p-017",
    productName: "Quantum Laptop",
    category: "Electronics",
    price: 1180,
    rating: 4.6,
    stock: 11,
  },
  {
    id: "p-018",
    productName: "AeroSmart Wireless Headphones",
    category: "Electronics",
    price: 175,
    rating: 4.4,
    stock: 27,
  },
  {
    id: "p-019",
    productName: 'SmartVision TV 55"',
    category: "Electronics",
    price: 730,
    rating: 4.5,
    stock: 13,
  },
  {
    id: "p-020",
    productName: "EcoHome Blender",
    category: "Home Appliances",
    price: 92,
    rating: 4.1,
    stock: 26,
  },
];

const productName = products
  .filter((item) => item.category === "Home Appliances")
  .sort((a, b) => b.price - a.price)
  .slice(0,4)
  .map(item => {return {name: item.productName}});
console.log(productName)

// const productName = products
// .filter((item) => item.category === "Furniture")
// .sort((a, b)=> b.rating - a.rating).slice(0,3).map(item =>{
//     return {name: item.productName}
// });
// console.log(productName)






// const topProducts = products
//   .filter((item) => item.category === "Electronics")
//   .sort((a, b) => b.stock - a.stock).slice(0,3)
//   .map(item => {
//     return { name: item.productName };
//   });
// console.log(topProducts)

