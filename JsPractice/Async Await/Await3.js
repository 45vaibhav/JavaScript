async function fun(){
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            success=true
            if(success){
                resolve(20);
            }else{
                reject("reject")
            }
        }, 1000);
    }) 
}
async function getdata(){
    try{
    let a=await fun()
    console.log(a+40);
    
    }
    catch(err){
        console.log(err);  
    }
}
getdata();
console.log("other task");

/*
in fun
other task
60
*/