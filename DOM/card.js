// let fetch_data=fetch("").then()



let url = "https://fakestoreapi.com/products"
let task = async () => {
    let data = await fetch(url)
    let res = await (data.json())
    console.log(res);
}
task()