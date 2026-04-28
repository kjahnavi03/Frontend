export{}
//1)Primitive: Define a type alias Username that represents a simple string
type name = string;
let userName:name = "Janu";
console.log(userName);


//2)Object: Create a type alias Car with 2 properties: brand(string) and year(number)
type car={
    brand:string;
    year:number;
};

let car1:car={
    brand:"Kia",
    year:2026,
};

//3)Optional Property: Define a profile type where bio is an optional String and is is a number
// type profile={

// }
