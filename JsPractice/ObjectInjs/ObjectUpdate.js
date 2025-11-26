const object={
	name:"vaibhav",
	address:"buldhana",
	college:{
		name:"kbp",
		grade:"A"
	},
	subject:["java","python"]
}

console.log(object.name)
console.log(object.address)

object.college.name="yashoda"

console.log(object.college.name)


object.age=21
console.log(object)


/*
vaibhav
buldhana
yashoda
{
  name: 'vaibhav',
  address: 'buldhana',
  college: { name: 'yashoda', grade: 'A' },
  subject: [ 'java', 'python' ],
  age: 21
}
*/