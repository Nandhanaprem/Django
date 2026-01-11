/*
let age=21
if (age>=18){
    console.log("Eligiible for vote".toUpperCase())
}
else{
    console.log("Not Eligible for vote")
}
    */
/*
let day=2
if(day==1){
    console.log("Monday")
}
else if (day==2){
    console.log("Tuesady")
}
else if (day==3){
    console.log("Wednesday")
}
else{
    console.log("Invalid")
}
    */

let day=2
switch(day){
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday" )   
        break
    case 3:
        console.log("Wednesday")
            break
     default:
        console.log("Invalid entry")
        break      
        }

let num=20
console.log(num%2==0?"Even":"Odd")


let a=1,counter=0
while(true){
    if(a%7==0 && a%9==0){
        console.log(a)
        counter++
    }
    if(counter==3){
        break
    }
a++

}