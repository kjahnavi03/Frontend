export{}
//Interface

//1)Create an interfaceperson with:
//name(string)
//age(number)
//Then create one object using it.

interface Person{
    name:string;
    age:number;
};

let obj:Person={
    name:"Janu",
    age:21,
}

console.log(obj);

//2)Create a variable status that only allows:
//"active" or "inactive"
//Try assigning a wrong value and observe the error.

let  status:"active "|"inactive";
console.log(status="active ");
// console.log(status="error");
//Type '"error"' is not assignable to type '"active " | "inactive"'.


//3)Create an interface Car with:
//brand
//model
//Then create 2 car objects
interface car{
    brand:string;
    model:string;
}

let car1 : car={
    brand:"RR";
    model:"latest"
};

console.log(car1);

//4)Create an interface user:
//name
//role->only "admin" or "user"
//create one object

type role1 = "admin"|"user";
interface user{
    name: string;
    role : role1;
}

let 

//5)create an interface Button:
//text
//type->"primary" or "secondary"

//6)create an interface order:
//id
//status->"pending" or "completed"
