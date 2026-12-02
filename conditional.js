const userName = "Esther"
const password = "1234"

if(userName==="Esther"&& password==="1234") {
    console.log("Login successful");
} else if (userName=== "Esther"&& password!=="1234") {
   console.log("Invalid password");
}else if (userName!== "Esther" && password === "1234") {
  console.log("invalid userName");
} else {
    console.log("Login failed!");
}

const user = "Ayo"
const pin = "1234"

if(user==="Ayo" && pin==="1234") {
    console.log("Login successful");
}else{
    console.log("transaction failed");
}
