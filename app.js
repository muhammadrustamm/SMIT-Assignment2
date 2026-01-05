//TASK 1
// var Celsius=prompt("Enter temperature in Celsius")
// if(Celsius>40){
//     console.log("Extremely hot ")
//     }
//     else if(40>=Celsius>=31){
//     console.log("Hot")
// }  
//      else if(30>=Celsius>=21){
//     console.log("Warm")
// }
//     else if(20>=Celsius>=11){
//         console.log("Cool")
//     }
//     else
//     console.log("cold")




//TASK 2
// var month=+prompt("Enter 1 to 12 for months")

// switch(month){
//     case 1:
//         console.log("January has 31 days");
//         break;
//     case 2:
//         console.log("February has 28 days")
//         break;
//     case 3:
//         console.log("March has 31 days");
//         break;
//     case 4:
//         console.log("April has 30 days")
//         break;
//     case 5:
//         console.log("May has 31 days");
//         break;
//     case 6:
//         console.log(" June has 30 days")
//         break;
//     case 7:
//         console.log("July has 31 days");
//         break;
//     case 8:
//         console.log("August has 31 days")
//         break;
//     case 9:
//         console.log("September has 30 days");
//         break;
//     case 10:
//         console.log("October has 31 days")
//         break;
//     case 11:
//         console.log("November has 30 days");
//         break;
//     case 12:
//         console.log("December has 31 days")
//         break;

//     default:
//         console.log("invalid input")
// }




//task 3
// for(var i=1; i<=20;i++){
//     console.log(i)
// }



//TASK 4
// var num=+prompt("Enter starting number")
// while(num>=1){
//     if(num%3==0){
//     console.log(num)
// }
// num--
// }



//TASK 5
// var num
// do {
//     var num=+prompt("Enter a number")
// } while(num<50){
//     console.log(num)}



//TASK 6
// for(var i=1; i<=10; i++){
//     if(i%2==0){

        
//     for(var j=1;j<=i;j++){
        
//         console.log(j)
//     }
//   }
// }  


//TASK 7
// for(var i=1;i<=15;i++){
//     if(i%3==0){
//         console.log("Fizz")
//     }
//     else if(i%5==0){
//         console.log("Buzz")
//     }
//     else{
//         console.log(i)
//     }
// }


// TASK 8
// let score=+prompt("enter your initial score:")
// let total=score+20
// console.log("Your initial svore is "+score)
// console.log("your total score is "+total)


// task 9
// let firstName=prompt("Enter your name: ")
// let lastName=prompt("Enter your last name")
// firstName+=lastName
// console.log(firstName)

// TASK 10
// let price=+prompt("Enter the oroginal price of product")
// let newPrice=price-(price*10/100)
// console.log("Original price is "+price)
// console.log("Price after 10% discount is "+newPrice)


// TASK 11
// let items=[]
// for(let i=1;i<=5;i++){
//     let item=prompt("Enter "+i+" name")
//     items.push(item)
// }
// for (let i = 0; i < items.length; i++) {
//     console.log(items[i]);
// }

// TASK 12
// let arr=[5, 10, 15, 20, 25]
// arr[1]=100
// arr[3]=500
// console.log(arr)


// task 13
// let arr=[1,2,3,4,5]
// for(let i=0; i<arr.length;i++){
//     arr[i]=arr[i]*2
//     console.log("Multiplying "+(i+1)+" with 2 "+arr[i])
// }
// console.log(arr)


// Task 14
// let arr1 = [1,2,3]
// let arr2 = [4,5,6]
// let combined = []
// for(let i=0; i < arr1.length; i++){
//     combined.push(arr1[i])
// }
// for(let i=0; i < arr2.length; i++){
//     combined.push(arr2[i])
// }
// console.log(combined)



// Task 15
let arr = [10, 15, 20, 25, 30]
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 10 === 0) {
        arr[i] = arr[i] + 5
    }
}

console.log(arr)












