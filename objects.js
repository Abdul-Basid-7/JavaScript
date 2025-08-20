
const mysym = Symbol("key1")  //syntax ofsymbol

const user = {
    name: "abdul",
    mysym: "mykey1",   //here the type of mysym is string not symbol
    [mysym]: "mykey2",  //here the type of mysym is symbol it has a syntax to write in object like [variable]: "value";
    age: 24,
    greeting : function(){
    console.log(`hello this side ${this.name}`);
    },
    location: "bijnor",
    email: "abdulbasid@gmail.com"
}

// console.log(user.age);
console.log(user["email"]); //ye professinal manner h object ki keys ko access krne k liye.
 //same ese hi ham symbol ko access krte hai let see

// console.log(user);


//kisi object ko freeze krna ho to object.freeze(object_name), jisse koi object me koi change na kr paye


// user.greeting = function(){
//     console.log(`hello this side ${this.name}`);
    
// }
// console.log(user.greeting());


