const arr=[10,20,30,40,50]
const[a,b,...rest]=arr
console.log(a)
console.log(b)
console.log(arr)
console.log(...rest)
 // when we want specific value then use commas separation

const[c, ,e, ,f]=arr
console.log(arr)
console.log(c)
console.log(e)
console.log(f)


/*
10
20
[ 10, 20, 30, 40, 50 ]
30 40 50

specific value in array
[ 10, 20, 30, 40, 50 ]
10
30
50
*/