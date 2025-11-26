function career(callback){
    console.log("in career")
    setTimeout(() => {
        callback()
    }, 1000);
}
    function job(callback){
        console.log("in job function");
        setTimeout(() => {
            callback()
        }, 1000);
    }
    function gadi(callback){
        console.log("in gadi function");
        setTimeout(() => {
            callback()
        }, 1000);
        
       } 
    

career(()=> {
    job(()=> { 
        gadi(()=> {
            console.log("callback hell completed");
            
        });
    });
});

console.log("other task");


// O/P:in career
// other task
// in job function
// in gadi function
// callback hell completed