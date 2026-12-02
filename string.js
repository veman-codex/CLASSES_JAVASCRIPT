// let textstring = " Hello world "
// // methods 
// /*touppercase
// |*toLowercase
// trim
// |*/
// let textstring = " Hello World "
//  let caps = textstring.toUpperCase()
//  let lows = textstring.toLowerCase()
//  let fullLen = textstring.length
// let trimmmedstart = textstring.trimstart()
// let trimmedEnd = textstring.trimEnd()
//  let trimmed = textstring.trim()
//  let trimmedLen = trimmed.length
//  let searchstr = textstring.includes("Esther")
//  console.log(caps)
//  console.log(lows)
//  console.log(fullLen)
//  console.log(trimmed)
//  console.log(trimmedLen)

// let firstName = "Esther"
// let lastName = "Ogbu"
// let fullName = firstName + lastName
// let sentence = `Her first name is ${firstName} and her last name is ${lastName}`
// console.log(fullName)
// console.log(sentence)

// let StudentName = "Ade"
// let courseName = "SoftwareEngineering"
// let tutorName = "Esther"
// let sentence = `My Name is ${StudentName} and i just started taking ${courseName}, I am being taught by ${tutorName}`
// console.log(sentence)

// let signUpPassword = "Esther1234 "
// let savedPassword = signUpPassword.trim()
// let signInPassword =  "Esther1234 "
// if(savedPassword === signInPassword){
//     console.log("Success")
// } else{
//      console.log("Failed")
//  }


// let fullName = "Adebomi Victor Ayomikun"
// let firstName = fullName.slice(0,7)
// let lastName = fullName.slice(-8)
// let middleNameAndlastName = fullName.slice(5)
// let middleName = fullName.substring(7 , 12)
// console.log(firstName)
// console.log(lastName)
// console.log( middleNameAndlastName)

// let article = "Esther  is a woman , Esther loves reading , Esther can teach"
// let replacing = article.replaceAll("Esther","She")
// let replacingAll = article.replaceAll("Esther","She")
// let cutString = article.slice(20)
// console.log(replacSome)
// console.log(replacing)
// console.log(replacingAll)

// let christmasCheer = "Ho"
// let repeatCheer = christmasCheer.repeat(3)
// console.log(repeatCheer)

// // split , join concat
const myFullName = "Esther Uzoma Ogbu";

const commasplit = myFullName.split(",");
const spacesplit = myFullName.split(" ");
const dashsplit = myFullName.split("-");

console.log(commasplit);
console.log(spacesplit);
console.log(dashsplit);

const newstring = "She is a nice girl but she can be mean sometimes";
const splitstring = newstring.split("she");

console.log(splitstring);


let panlidromeWord = "madam"
let reverseString = panlidromeWord.split("").reverse().join()

if(panlidromeWord === reverseString){
    console.log("This is a panlidrome")
}else{
    console.log("This is  not panlidrome")
}
console.log(reverseString)





function checkPalindrome(word) {
    let reverseString = word.split("").reverse().join("");

    if (word === reverseString) {
        console.log("This is a palindrome");
    } else {
        console.log("This is not a palindrome");
    }
}

checkPalindrome("madam");