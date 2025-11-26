function career(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Engineering");
            
            resolve()
        }, 1000);
    })
}
function job(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("IT job");
            
            resolve()
        }, 1000);
    })
}
function gadi (){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Fortuner");
            resolve()
            
        }, 1000);
    })
}

career().then(job).then(gadi).then(()=>{
    console.log("setteled");
    
})
.catch(()=>{
    console.log("not setteled");
    
})


// if the promise is rejected then then they call catch . We can call catch at only one time

// O/P:Engineering
// IT job
// Fortuner
// setteled