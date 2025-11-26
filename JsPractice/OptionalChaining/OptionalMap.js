const person=[
	{
	name:"vaibhav",
	address:"buldhana"
	},
	{
	name:"prathmesh",
	address:"dharashiv"
	}
	

];

const data=person.map((val)=>{
	 return (
		val.name
		);

})

console.log(data)
console.log(data[0])

/*
o/p:[ 'vaibhav', 'prathmesh' ]
	
	vaibhav


*/