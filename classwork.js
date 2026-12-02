// 1
const name = "  Chidinma Okafor";
console.log(name.trim());
// 2
const word = "Javascript";
console.log(word.toUpperCase());
console.log(word.length);
// 3
const city = "Lagos";
console.log(city.charAt(0));
console.log(city.at(-1))
// 4
const greet = "Welcome to TechCrush"
console.log(greet.includes("Tech"));
// 5
const file = "resume.pdf";
console.log(file.startsWith("cv"));
console.log(file.endsWith(".pdf"));
// 6
const phrase = "I love coding";
console.log(phrase.indexOf("love"));
// 7
let christmasCheer = "Ha"
let repeatCheer =christmasCheer.repeat(3);
console.log(repeatCheer);
// 8
const text = "Javascript";
console.log(text.slice(4))
console.log(text.substring(0,4))
// 9
const email = "Esther.Ogbu@Gmail.com";
console.log(email.toLowerCase())
// 10
// const Username = "Ngozi Adaeze Bello"
// const Name =Username.split(" ");
// const parts = 
// 11
const fullName2 = "Tunde Bakare";
const names = fullName2.split(" ");
console.log(names[0][0] +names[0][1]);
// 12
const message = "I am a fronted developer";
let replace = message.replace("fronted,frontend")
console.log(replace)
// 13
const phone = "O803-123-4667";
let replaceAll = phone.replaceAll("-","")
console.log(replaceAll)
// 15
const sentence = "Backend development is fun";
console.log(sentence.split(" ").length);


