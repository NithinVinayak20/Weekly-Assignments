import { log } from "node:console"

function fibonacci(n:number){
    if(n<0)
    {
        console.log("It is invalid number")
    }
    else
    {
    let first=0
    let second=1
    for(let i=0;i<n;i++)
    {
        console.log(first)
       let next = first+second
       first = second
       second = next
        
    }

}}
fibonacci(5)
fibonacci(-5)