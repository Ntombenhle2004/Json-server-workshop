"use strict";
// //import axios from "axios";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
let characters = [];
function fetchItems() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("http://localhost:3000/items");
            const data = yield response.json();
            // console.log(data); // This is the actual data
            characters = yield data;
            console.log(characters[5]);
        }
        catch (error) {
            console.log("Error:", error);
        }
    });
}
// Calling the function
fetchItems();
// console.log("hello");
// console.log(characters);
let root = document.getElementById("root");
function noCharacterData(rootElement, message) {
    rootElement.innerHTML = message;
}
noCharacterData(root, " there are no characters to display");
