// let data={

//   "id": 1,
//   "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//   "price": 109.95,
//   "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//   "category": "men's clothing",
//   "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//   "rating": {
//     "rate": 3.9,
//     "count": 120
    
//   }
// }
// console.log(`the product id is ${data.id},\n the product title is ${data.title},\n the product price is ${data.price},\n the product description is ${data.description},\n the product category is ${data.category},\n the product image url is ${data.image},\n the product rating is ${data.rating.rate} and the total count of ratings is ${data.rating.count}.`);


let student=[
  {name:'hema',age:19, id:'DCL01',parents:{father:'suresh',mother:'sindhu'},hobbies:['dancing','singing'],adress:'hyderabad'},
  {name:'sindhu',age:20,id:'DCL02',parents:{father:'suresh',mother:'sindhu'},hobbies:['dancing','singing'],adress:'banglore'},
  {name:'suresh',age:20,id:'DCL03',parents:{father:'krishna',mother:'lakshmi'},hobbies:['gardening','cooking'],adress:'pune'},
  {name:'roopa',age:20,id:'DCL04',parents:{father:'kiran',mother:'lakshmi'},hobbies:['gardening','cooking'],adress:'chennai'},
  {name:'jaya',age:20,id:'DCL05',parents:{father:'krishna',mother:'lakshmi'},hobbies:['gardening','cooking'],adress:'Andhra'},

]
console.log(`name: ${student[0].name},\n age: ${student[0].age},\nfather name: ${student[0].parents.father},\n mother name: ${student[0].parents.mother}, \nhobbies  ${student[0].hobbies}\n adress:${student[0].adress}`);
console.log(`name: ${student[1].name}, \nage: ${student[1].age}, \nfather name: ${student[1].parents.father}, \n mother name: ${student[1].parents.mother},\n hobbies ${student[1].hobbies}\n adress:${student[1].adress}`);
console.log(`name: ${student[2].name}, \nage: ${student[2].age},\n father name: ${student[2].parents.father},  \nmother name: ${student[2].parents.mother},\nhobbies  ${student[2].hobbies}.\n adress:${student[2].adress}`);
console.log(`name: ${student[3].name}, \nage: ${student[3].age}, \nfather name: ${student[3].parents.father},  \nmother name: ${student[3].parents.mother},\nhobbies  ${student[3].hobbies}.\n adress:${student[3].adress}`);
console.log(`name: ${student[4].name}, \nage: ${student[4].age}, \nfather name: ${student[4].parents.father},	 \nmother name: ${student[4].parents.mother},\nhobbies  ${student[4].hobbies}.\n adress:${student[4].adress}`);

let employee=[
  {name:'supraja',age:25,company:'tcs',role:'python developer',salary:300000,contacts:[3204792921,8029492045]},
  {name:'sindhu',age:20,company:'tcs',role:'frontend developer',salary:600000,contacts:[3204792921,8029492045]},
  {name:'suresh',age:20,company:'tcs',role:' java developer',salary:900000,contacts:[3204792921,8029492045]},
  {name:'roopa',age:20,company:'tcs',role:'backend developer',salary:800000,contacts:[3204792921,8029492045]},
  {name:'jaya',age:20,company:'tcs',role:'fullstack developer',salary:400000,contacts:[3204792921,8029492045]},  
]

console.log(`name: ${employee[0].name},\nthe age : ${employee[0].age},\nthe company : ${employee[0].company},\n the salary : ${employee[0].salary},\n the role : ${employee[0].role},\n the contacts  ${employee[0].contacts}.`);
console.log(`name: ${employee[1].name},\nthe age : ${employee[1].age},\nthe company : ${employee[1].company},\n the salary : ${employee[1].salary},\n the role : ${employee[1].role},\n the contacts  ${employee[1].contacts}.`);
console.log(`name: ${employee[2].name},\nthe age : ${employee[2].age},\nthe company : ${employee[2].company},\n the salary : ${employee[2].salary},\n the role : ${employee[2].role},\n the contacts  ${employee[2].contacts}.`);
console.log(`name: ${employee[3].name},\nthe age : ${employee[3].age},\nthe company : ${employee[3].company},\n the salary : ${employee[3].salary},\n the role : ${employee[3].role},\n the contacts  ${employee[3].contacts}.`);
console.log(`name: ${employee[4].name},\nthe age : ${employee[4].age},\nthe company : ${employee[4].company},\n the salary : ${employee[4].salary},\n the role : ${employee[4].role},\n the contacts  ${employee[4].contacts}.`);  

let mobile=[
  {model:'vivo',color:['black','white','silver'],storage:'4g',price:2000},
  {model:'poco',color:['black','white','silver'],storage:'5g',price:30000},
  {model:'jio',color:['black','white','silver'],storage:'5g',price:4000},
  {model:'realme',color:['black','white','silver'],storage:'4g',price:5000},
  {model:'apple',color:['black','white','silver'],storage:'4g',price:6000},
]
console.log(`model : ${mobile[0].model},color :${mobile[0].color},storage:${student[0].storage},price :${student[0].price}`)

