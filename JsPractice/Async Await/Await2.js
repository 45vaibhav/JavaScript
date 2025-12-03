async function fun() {
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve(10)
        }, 1000);
    })
    
}
async function getData(){
    let data=await fun()
    console.log(data+20);
    
}
getData()
console.log("other task");
