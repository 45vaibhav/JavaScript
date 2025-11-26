const person=[
	{
	name:"vaibhav",
	address:{
		phone:"7498146954",
		city:"buldhana"
		}
	},
	{
	name:"suyash",
	address:{
		phone:"8439498538",
		city:"satara"
		}
	}

]

console.log(person[0].address?.city)
console.log(person[0].name)


/*
o/p:buldhana
    vaibhav
*/