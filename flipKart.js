productsData=[
    {
        id:1,
        name:"Laptop",
        desc:"High performance laptop for work and gaming",
        price:65000
    },
    {
        id:2,
        name:"Smartphone",
        desc:"Android smartphone with AMOLED Display",
        price:25000

    },
    {
        id:3,
        name:"Headphones",
        desc:"Noise cancelling wireless headphones",
        price:4500

    },
    {
        id:4,
        name:"smartwatch",
        desc:"Fitness tracking smartwatch",
        price:7000

    },
    {
        id:5,
        name:"keyboard",
        desc:"Mechanical keyboard with backlight",
        price:4000

    },
    {
        id:6,
        name:"Mouse",
        desc:"Wireless ergonimic mouse",
        price:1200

    },
    {
        id:7,
        name:"Monitor",
        desc:"24-inch Full HD LED Monitor",
        price:15000

    },
    {
        id:8,
        name:"Speaker",
        desc:"Bluetooth portable speaker",
        price:2800

    },
    {
        id:9,
        name:"Power Bank",
        desc:"10000mAh fast charging power bank",
        price:1800

    },
    {
        id:10,
        name:"USB Drive",
        desc:"64GB high speed USB flas drive",
        price:900

    }


];
let cart=[]
let container=document.getElementById('container')
function data(products){
    container.innerHTML=""
    let b=products.map((value) => {
       return `<div id="card">
            <h1>${value.name}</h1>
            <p>${value.desc}</p>
            <mark>${value.price}</mark><br><br>
            <button onclick="add(${value.id})">Add product</button>
        </div>`
    });
    container.innerHTML+=b.join("")
}
data(productsData) 

function filterD(){
    let search=document.getElementById('search').value.toLowerCase()
    let tempData=productsData.filter((item)=>item.name.toLowerCase().includes(search))
    data(tempData)
}

//Adding product to the cart
function add(product){
    let tempData=productsData.find((item)=>item.id==product)
    alert(`${tempData.name} is added`);
    cart.push(tempData)
    totalBill()
    document.getElementById('cartLength').innerHTML=cart.length
    
}

//finding the totalbill of the products added in cart
function totalBill(){
    let sum=cart.reduce((acc,value)=>acc+value.price,0)
    document.getElementById('cartTotal').innerHTML=sum

}

//clearing cart
function clearCart() {
    cart = [];
    document.getElementById('cartLength').innerHTML = 0;
    document.getElementById('cartTotal').innerHTML = 0;
    alert("Cart cleared");
}

