function fun(){
    let success=true;
return new Promise((resolve,reject)=>{
    setTimeout(() => {
        
        if(success){
            resolve("Promise completed")
        }
        else{
            reject("Promise rejected")
        }
    }, 1000);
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


// O/P:after fun
//     in then Promise completed