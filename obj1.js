// // let mobile={name:"samsung",model:"vivo",color:"black",price:20000,ram:"4gb",storage:"64gb"}

// // let laptop={name:"dell",model:"rysen",color:"silver",price:50000,ram:"8gb",storage:"1tb"}

// // let bike={name:"honda",model:"shine",color:"red",price:80000}

// // let car={name:"audi",color:"white",price:5000000}

// // let house={name:"my home",color:"white",price:5000000,location:"bangalore"}

// // let dress={name:"saree",color:"red",price:2000}

// // let actor={name:"prabhas",age:30,height:"5.10",weight:"80kg"}

// // let actress={name:"anushka",age:28,height:"5.6",weight:"60kg"}

// // console.log(`${mobile.name} is a ${mobile.color} color mobile with ${mobile.ram} RAM and${mobile.storage} storage, priced at ${mobile.price}.`);
// // console.log(`${laptop.name} is a ${laptop.color} color laptop with ${laptop.ram} RAM and ${laptop.storage} storage, priced at ${laptop.price}.`);
// // console.log(`my bike name is ${bike.name} is a ${bike.color} color bike, priced at ${bike.price}.`)
// // console.log(`${car.name} is a ${car.color} color car, priced at ${car.price}.`);
// // console.log(`${house.name} is a ${house.color} color house in ${house.location}, priced at ${house.price}.`);
// // console.log(`${dress.name} is a ${dress.color} color dress, priced at ${dress.price}.`);
// // console.log(`${actor.name} is a ${actor.age} year old actor with height ${actor.height} and weight ${actor.weight}.`);
// // console.log(`${actress.name} is a ${actress.age} year old actress with height ${actress.height} and weight ${actress.weight}.`);



// let me={
//     name:"hema",
//     age:21,
//     degree:"BE",
//     hobbies:["singing,dancing,reading,sleeping,travelling"],
//     college:"KITS",
//     district:"prakasam"
// }
// console.log(`my name is ${me.name}, \niam ${me.age} years old,\n i recently completed my ${me.degree} and \n my hobbiies are ${me.hobbies},\n  iam from ${me.college}\n i stayed in ${me.district} `);


let data ={
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price": 109.95,
  "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}
console.log(`the product id is ${data.id},\n the product title is ${data.title},\n the product price is ${data.price},\n the product description is ${data.description},\n the product category is ${data.category},\n the product image url is ${data.image},\n the product rating is ${data.rating.rate} and the total count of ratings is ${data.rating.count}.`);