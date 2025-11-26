function fun(callback){
    console.log("in fun");
    setTimeout(() => {
        callback()
    }, 1000);
    
}
fun(function(){
    console.log("in callback function");
    
})

// O/P:in fun
// in callback function