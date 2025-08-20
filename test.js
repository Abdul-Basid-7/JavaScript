//IIFE (Immidiate Invoked Function Expression)

// ( function chai(){
//     console.log(`DB CONNECTED`);
// })();


// ((name)=>{
//     console.log(`Hey ! This side ${name}`);
// })
// ('Abdul Basid');

// console.log(Math.floor((Math.random() * 100) + 1));


let mydate = new Date()

console.log(mydate);  //toISOString and toJSON both method give default answer as this give
console.log(mydate.toString());   //  standard way of date with time
console.log(mydate.toDateString());  // Standard date(Fri Aug 15 2025) without time 
console.log(mydate.toLocaleDateString()); //  day/month/year
console.log(mydate.toLocaleString('default', {weekday: "long"})); 
