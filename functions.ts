// param type annotation
function add(a:number,b:number){
    return a + b
}
let sum1 = add(12,23.5)
console.log(sum1)

// param type anotation with function return type
function add_values(a:number,b:number):number{
    return a +b
}

// funcs that dont return a value:voids

function greeting(name:string):void{
    console.log("hello",name)
}
greeting{"jack"}


function hello(name:string):void{
    console.log('hello ${name}')
}
