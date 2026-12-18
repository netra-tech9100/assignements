const students = [
    {
    id : 1,
    name : "Rahul Patil",
    email : "rahul@gamil.com",
    course : "MERN STACK",
    marks : 85,
    city : "pune",
    isActive : true,
},
{
    id : 2,
    name : "Priya Sharma",
    email : "priya@gmail.com",
    course : "java",
    marks : 68,
    city : "pune",
    isActive : false,
},
{
    id : 3,
    name : "Amit Deshmukh",
    email : "amit@gmail.com",
    course : "Python",
    marks : 68,
    city : "pune",
    isActive : false,
},
{
    id : 4,
    name : "Sneha Joshi",
    email : "sneha@gmail.com",
    course : "MERN STACK",
    marks : 75,
    city : "Nashik",
    isActive : true,
},
{
    id : 5,
    name : "Neha Pawar",
    email : "neha@gamil.com",
    course : "Python",
    marks : 88,
    city : "pune",
    isActive : true,
}
];
//que1
// console.log(students)

// que2
// const res1 = students.map((students)=>{
//     return{
//         name : students.name,
//         email : students.email,
//         course : students.course
//     };
// });
// console.log(res1);
// //que3
// const res = students.filter(function(students){
//     return students.course === "MERN STACK";
// });

// res.forEach(function(students){
//     console.log(students)
// });

// //que4
// const res2 = students.filter(function(students){
//     return students.marks > 75
// });
// console.log(res2)

// que 5
// const res3 = students.find((students)=>{
//     return students.id == 3;
// });
// console.log(res3);

//que6
const res4 = students.sort(function(a,b){
    return b.marks-a.marks;
})
console.log(res4)

//que7
// const res5 = students.map((students)=>{
//     return students.name.toUpperCase()
// });
// console.log(res5)