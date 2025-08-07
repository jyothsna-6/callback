employees=[
    {eid:101,ename:"jk",esal:50000},
    {eid:102,ename:"kj",esal:60000},
]

createemployee=(emp,callback)=>{
    setTimeout(()=>{
        employees.push(emp),
        callback()
    },2000)
}
    getEmployees=()=>{
    }
    createemployee({eid:103,ename:"kj",esal:75000},getemployees)
