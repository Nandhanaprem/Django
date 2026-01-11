
function greet(name,age){
    console.log(`Hello ${name} You are ${age} years old`)
    
}
greet("Nandhana",22)

function is_even(num){
    if(num%2==0){
        return num+ "is even"

    }
    else{
        return num+ "is odd"
    }
}
console.log(is_even(32))


function add(...numbers){
    console.log(numbers)
}
add(45,2,8,12)


function add(...numbers){
    let total=0
    for(let i=0;i<numbers.length;i++)
    {
        total=total+numbers[i]
    }
    console.log(total)
}
add(45,3,4,5)

function fun(p){
    console.log(p)
}
fun({std_name:"Nandhana",age:"22",course:"Python"})