//array declaration

// let arr = ["abdul", "basid", 54, 76, 56.5]

// let array = new Array(5,33,44,88,97,4,7,9)

// console.log(arr[1]);
// console.log(array[4]);

// const newArr = array.join();    // this method adds all the array values and conveert them into strings

// console.log(array);
// console.log(newArr);  //here the type of newArr is string

// const array = [4,6,3,2,8,5,7]

// const newArr = array.slice(1, 3)  //this method returns a copy not original array 

// console.log(newArr);
// console.log(array);

// const newArr1 = array.splice(1,3)   //this method return original array and it took three arguments (index, deleteCount and element to add)
 
// console.log(array);
// console.log(newArr1);


// const  arr1 = [11,22,33,44]
// const arr2 = [55,66,77,88]
// const arr3 = ["abcd", "efgh", "xyz"]

// console.log( arr1.concat(arr2));

//to merge these two arrays together we can use concate() method
//but what if there are more than two arrays, so we use spread(...) operator
// const newarr = [...arr1, ...arr2, ...arr3]
// console.log(typeof(newarr));  //object
// console.log(newarr);




// let arr = ["abdul", "basid", [34, 45, 56], 444, 555, [45,45,345,56,[54,45,34,234]]]
//returns a new array with all sub-array elements
// console.log(arr.flat(Infinity));
//output
//['abdul', 'basid',34, 45, 56, 444, 555, 45, 45, 345, 56, 54, 45, 34, 234]



// let score = 100;
// let score2 = 200;
// let score3 = 300;

// const newarr = Array.of(score, score2, score3)
// console.log(newarr)  // [100, 200, 300]
// console.log(typeof(newarr));  //object


// let arr = [score, score2, score3]
// console.log(arr);  //  [100, 200, 300]
// console.log(typeof(arr));  //object




// console.log(Array.isArray("AbdulBasid"));  //false
// console.log(Array.isArray(["AbdulBasid", "abdul", "basid"]));  //true

// console.log(Array.from("Abdulbasid")); // output : ['A', 'b', 'd', 'u','l', 'b', 'a', 's','i', 'd']
// console.log(Array.from({name : "Abdul"}));  // unique case, returns a empty array bcoz confused to which (name or value) to be convert into array



