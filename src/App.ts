// //import axios from "axios";

// // const axios = require("axios");


//  let characters: any[];
// fetch("http://localhost:3000/items")
//   .then(function (response) {
//     // handle success
//     //console.log(response);
//     characters = response;
//   })

//   .catch(function (error) {
//     // handle error
//     console.log(error);
//   });
//   fetch();
//   console.log([2]);





  // @ts-ignore
// import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.7/+esm"
let characters: any[] = [];
async function fetchItems() {
  try {
    const response = await fetch("http://localhost:3000/items");
    const data = await response.json();
    // console.log(data); // This is the actual data
    characters =await data;
    console.log(characters[5]);
  } catch (error) {
    console.log("Error:", error);
  }
}
// Calling the function
fetchItems();
// console.log("hello");
// console.log(characters);

let root = document.getElementById("root") as HTMLElement 
function noCharacterData(rootElement: HTMLElement, message:string):void{
rootElement.innerHTML = message;
}
noCharacterData(root," there are no characters to display");
