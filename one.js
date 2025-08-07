let calc=(a,b,op)=>{
    if(op==="sum"){
        return a+b;
    }
    if(op==="multi"){
        return a*b
    }
}
let r1=calc(20,40,"sum")
console.log(r1)
let r2=calc(60,50,"multi")
console.log(r2)

let sum=(x,y)=>{
    return x+y
}
let multi=(x,y)=>{
    return x*y
}
let =(x,y,callback)=>{
    return callback(x,y)
}
let s1=calc(10,20,sum)
console.log(s1)
let s2=calc(10,20,multi)
console.log(s2)
