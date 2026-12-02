let names = ["Ayomi" , "Ayo" , "Juwon" , "Praise"]

console.log(names[3])
console.log(names.length)

//array methods
/*pop , push , shift , unshift */
console.log(names.pop)
console.log(names.push("Juwon"))
console.log(names.unshift("Jeff"))
console.log(names.shift)
console.log("this is the new names list: " + names)
console.log("MRS:" +names)


//higer order array methods 
const products  = [
 {name: "Rice", price: 45000, instock: true },
 {name: "Beans", price: 12000, instock: false },
 {name: "Garri", price: 8000, instock: true },
 {name: "Yam", price: 6500, instock: true },
];

products.forEach(p => {
console.log(p.name);
});
// Rice, Beans, Garri, Yam 

// You also get the position (index):
products.forEach((p, i) => {
 console.log(p.instock === true);
});

products.forEach((p, i) => {
  console.log(`${i + 1}.${p.name}`);
});

let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arrOfNums.forEach(num => {
    console.log(num * 2);
})


//MAP METHODS
const getAllNamesOfProducts = products.map(p => p.name)
const getAllPricesOfProducts = products.map(p => {
    return p.price
})
console.log(getAllNamesOfProducts)
console.log(getAllPricesOfProducts)

const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)

const name = ["Esther", "Blessings", "Steph", "Aanu"];
const appendName = name.map(name => `NIIT _IKD_${name}`)
console.log(appendName);

const places = [
  { city: "lag", population: 230000 },
  { city: "abj", population: 230000 },
  { city: "abk", population: 230000 },
  { city: "ibd", population: 230000 }
];

const cities = places.map(place => place.city);
console.log(cities);

const populations = places.map(place => place.population);
console.log(populations); 

const citiesWithNigeria = places.map(place => `nigeria ${place.city}`);
console.log(citiesWithNigeria); 

//filter method 
const inStockProducts = products.filter(p => p.inStock === true)
console.login(inStockProducts)

const populatedcity = places.filter((el)=>{
    return el.population >= 300
})
console.log(populatedcity)


const cheap = products.filter(p => p.price < 10000);
const available = products.filter(p => p.inStock);
const results = products.filter(p => 
  p.name.toLowerCase().includes(p.name.toLowerCase())
);
console.log(available);
console.log(cheap);
console.log(results);


console.log("This is me testing to git");