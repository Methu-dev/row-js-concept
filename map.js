// const obj = {};

// obj[course2] = { courseId: "level2" };
// obj[course1] = { courseId: "level1" };

// console.log(obj);

const frute1 = {name: "mango"}
const frute2 = {name: "banana"}

const frutItems = {};
frutItems[frute1] = {fruteId: "apple2"};
frutItems[frute2] = {fruteId: "apple1"};
// console.log(frutItems)

const frutes = [[frute1, "orenge"], [frute2, "watermalon"]];
const map = new Map(frutes);
// console.log(map)

const item = [{programe: "valo"}, {jibon: "ses"}]
const name = [{methu: "valo nah "}, {karon: "tar job nai"}]
const mp = new Map();
mp.set(item, { programId: "123" });
mp.set(name, { methuId: "430" });

for(let key of mp.keys()){
    key.name = "sohoj sorol kothin" + key.name
}
console.log(mp)
// console.log(mp);
// mp.forEach((value, key)=> {
//     key.name = "sohoj sorol kothin"
//     console.log(key)
// })



// const course1 = { name: "Programming Hero" };
// const course2 = { name: "Next Level Web Development" };

// const courses = [
//   [course1, "Level1"],
//   [course2, "Level2"],
// ];

// const map = new Map(courses);

// map.set(course1, { courseId: "level1" });
// map.set(course2, { courseId: "level2" });

// map.forEach((value, key) => (key.name = "Shohoz Shorol Simple " + key.name));

// for (let key of map.keys()) {
//   key.name = "Shohoz Shorol Simple " + key.name;
// }

// console.log(map);
