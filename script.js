let condition = true
let prom = new Promise((resolve, reject)=>{
    if(condition){
        resolve("promise Resolve")
    }
    else{
        reject("Resolve Reject")
    }
})
console.log(prom)

//---------------------Promise(Using Function)-------------------------------------------------------

function Data(condition){
return new Promise((resolve, reject)=>{
    if(condition){
        resolve("promise Resolve")
    }
    else{
        reject("Resolve Reject")
    }
})
}
console.log(Data(true))

function onfull(result){
    console.log(result)
}

function reject(error){
    console.log(error)
}

Data(true).then(onfull).catch