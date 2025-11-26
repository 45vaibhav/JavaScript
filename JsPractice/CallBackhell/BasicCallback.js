function fun(callback){
    console.log("in fun")
    callback()
}
fun(()=>{
    console.log("in callback function");
    
})


// O/P:in fun
// in callback function