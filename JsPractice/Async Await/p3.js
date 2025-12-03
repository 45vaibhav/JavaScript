function fun(){
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve()
        }, 1900);
    })
    
}
function getData(){
    fun().then(()=>{
        console.log("after resolve");
        
    })
}
getData();
console.log("other task");

/*
in fun
other task
after resolve
*/
