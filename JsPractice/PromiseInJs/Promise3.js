function fun(){
    
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
             success=true
             if(success){
                resolve("promise completed")
             }else{
                reject("promise rejected")
             }
        }, 1000);
    })
    .then((msg)=>{
        console.log("after then",msg);
        
    })
    .catch((err)=>{
        console.log("after catch",err);
        
    })
    .finally(()=>{
        console.log("in finally");
        
    })
}
fun()
console.log("after fun")


// O/P:after fun
// after then promise completed
// in finally