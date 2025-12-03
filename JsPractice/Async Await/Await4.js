function fun(){
    console.log("in fun");
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Engineering");
            resolve(20)
        }, 1000);
    })
    
}
function job(){
    console.log("in job function");
    return new Promise((resolve , reject)=>{
        setTimeout(() => {
            console.log("IT job");
            resolve(50);
        }, 1000);
    })
    
}
async function getData(){
    let a = await fun();
    let b= await job()
    console.log(a);
    console.log(b);
}
getData();
console.log("other task");

/*
in fun
other task
Engineering
in job function
IT job
20
50
*/