function fun(){
    return new Promise((resolve,reject)=>{
        console.log("in promise");
        
        resolve("Promise completed")
        reject("Promise rejected")

    })
    .then((msg)=>{
        console.log("in then",msg);
    })
    .catch((err)=>{
        console.log("in catch",err);
        
    })

}
fun()
console.log("after fun")


// o/p:
// in promise
// after fun
// in then Promise completed