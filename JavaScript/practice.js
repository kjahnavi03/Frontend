let str="Hello";
console.log(str.toUpperCase());
console.log(str.toLowerCase());

let str1="This is capgemini training and this is a javascript class";
console.log(str1.indexOf("is"));
console.log(str1.indexOf("is", 5));
console.log(str1.lastIndexOf("is"));
console.log(str1.includes("Cap"));
console.log(str1.startsWith("is",5));
console.log(str1.endsWith("class"));


console.log(str1.substring(5,9));
console.log(str1.substring(-2,4));
console.log(str1.substring(9,5));
console.log(str1.substring(-8,9));

console.log(str1.slice(5,9));
console.log(str1.slice(-2,4));
console.log(str1.slice(9,5));
console.log(str1.slice(-8,9));

console.log(str1.concat("It's going good"));
console.log(str1);

let str2="  hi  "
console.log(str2.trim());
console.log(str2.trimStart());
console.log(str2.trimEnd());

console.log(str1.split(" "));

console.log(str1.replace("is","as"));
console.log(str1.replaceAll("is","as"));