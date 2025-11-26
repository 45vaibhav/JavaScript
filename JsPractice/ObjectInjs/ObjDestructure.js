const person={
	name:"vaibhav",
	age:21,
	address:"buldhana"


}
const{name,age}=person
console.log(person)
console.log(name)
console.log(age)

// spread operator using objects

const new_person={...person, college:"KBP"}

console.log(new_person)
console.log(new_person.college)


