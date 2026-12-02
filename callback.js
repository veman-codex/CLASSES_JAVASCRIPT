function doHomework(subject, whenDone) {
  console.log(`Doing ${subject} homework...`);
  whenDone();
}

function celebrate() {
    console.log("Done! Time to play.");
}

doHomework("maths", celebrate); // no () on celebrate!

// or write the callback right there:
doHomework ("English", ()  => console.log("Yay!"));

// HIGH ORDER FUNCTION
//  A function that takes a function = higher order 
function calculate(a , b, operation) {
    return operation(a ,b);
}

calculate(5 ,3 , (x , y) => x + y); // 8
calculate(5 ,3 ,(x , y) => x * y); // 15
calculate(5 ,3 ,(x , y) => x - y);// 2
console.log(calculate(5, 3, (x, y) => x + y)); // Output: 8
console.log(calculate(5, 3, (x, y) => x * y)); // Output: 15
console.log(calculate(5, 3, (x, y) => x - y)); // Output: 2

function appendName(name, append) {
    return append(name);
}
function addLastName(name) {
    return name + " Smith";
}

function addTitle(name) {
    return "Dr. " + name;
}

console.log(appendName("John", addLastName)); // Output: John Smith
console.log(appendName("Alice", addTitle));   // Output: Dr. Alice
console.log(appendName("Sarah", (n) => n + " Jr.")); // Output: Sarah Jr.

function calculate(x, y, z, operation) {
    return operation(x, y, z);
}

console.log(calculate(5, 3, 2, (x, y, z) => x + y - z)); // Output: 6
console.log(calculate(5, 3, 2, (x, y, z) => x * y * z)); // Output: 30
console.log(calculate(5, 3, 2, (x, y, z) => x - y % z)); // Output: 4
