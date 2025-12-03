 async function fun(){
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve();
        }, 1500);
    })
    
 }
 async function getData(){
     await fun()
    console.log("in getDAta");
    
 }
 getData()
 console.log("other task");

 /*
O/P:in fun
other task
in getDAta
 */
 