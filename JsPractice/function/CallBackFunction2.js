function fun(a,gun){
	console.log(a)
gun()
}
fun(10,()=>{
console.log("hellow")
console.log("world")
})

/*
10
hellow
world
*/