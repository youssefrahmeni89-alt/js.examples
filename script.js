const numbers = [10,-12,7,14,100]

function search (input){
     return numbers.find(function(x){


        return x === input
      })

}


console.log("Result: ", search(100));

const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 19.99,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Gaming Keyboard",
    price: 49.99,
    category: "Electronics"
  },
  {
    id: 3,
    name: "Water Bottle",
    price: 9.99,
    category: "Home"
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 59.99,
    category: "Sports"
  },
  {
    id: 5,
    name: "Backpack",
    price: 29.99,
    category: "Accessories"
  },
  {
    id: 6,
    name: "Backpack",
    price: 59.99,
    category: "Accessories"
  },
];

result = products.find(function(p){
    return p.name === "Backpack" && p.price === 59,99;

});
console.log("product found:",result);


console.log


const values = [20,17,12,13,2]//[20,12,2]
result =  values.filter(function(x){
    return x % 2 !== 0;
});
console.log ("even numbers:",result);

const Electronics = products.filter(function(p){
    return p.category === "Electronics";
});

console.log("Electronics:".Electronics);

console.log(
    "less than 99.99:",
    products.filter(function(p){
        return p.price <= 99.99 && p.category === "Electronocs";
    ;
}));



//numbers =[1,2,3];
//const squares = numbers.map(function(x){
    //return x*x;
//});

//console.log("squares:",squares);

//const names= ["adam","anna","steve"];
//const titles = names.map(function(name){
    //return '<h1>$(name)</h1>';
//});

//console.log(titles);




//results = products.map(function(p){
   // return'<div>'
    //<h2>${p.name}</h2>,
    //<h2>${p.price.toFixed}</h2>,
    //<p>${p.category}</p>
   // </div>
    //';'
//});


//console.log("product catalog:",result);







//factory function
function creatEmployee(name,salary,socialSecurityNumber){
  return{
    id:new Date(),
    name,
    salary,
    socialSecurityNumber,
  };
}

const e = creatEmployee("ahmed",1000,7895);
console.log("created Employee:",e);


//constructor function

function Employee(name,salary, socialSecurityNumber){
  this.id = new Date();
  this.name = name;
  this.salary = salary;
  this.socialSecurityNumber = socialSecurityNumber;
}

const e2 = new Employee("mahmoud",7000,7000)

console.log("constructed Employee:",e2);;



