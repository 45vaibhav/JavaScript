async function fun(){
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve()
        }, 1000);
    })
        
    }
    
fun().then(()=>{
        console.log("in then");


console.log("other tasks ");
})
/*
in fun
in then
other tasks
*/