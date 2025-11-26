const person=[
	{
	name:"vaibhav",
	salary:10000
	},
	{
	name:"suyash",
	salary:32942094
	},
	{
	name:"prathmesh",
	salary:4274489
	}
]

const paise=person.filter((val)=>{
	return(
	   val.salary>12000
	);

})

console.log(paise)
console.log(paise[0].name)


/*
[
  { name: 'suyash', salary: 32942094 },
  { name: 'prathmesh', salary: 4274489 }
]
suyash
*/