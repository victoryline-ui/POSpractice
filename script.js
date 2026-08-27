const productSearchInput = document.querySelector(".productSearchInput")
const productListContainer = document.querySelector(".productListContainer")
const cartListContainer = document.querySelector(".cartListContainer")
const totalPriceDisplay = document.querySelector(".totalPriceDisplay")


let shoppingCartList = [];
const Items = [
    {productId : 101, productName : "Fish" ,productPrice : 150 , productStock : 15},
    {productId  : 102, productName : "Chicken" ,productPrice : 300 , productStock : 35},
    {productId  : 103, productName : "Beef" ,productPrice : 450 , productStock : 20},
    {productId  : 104, productName : "Pork" ,productPrice : 350 , productStock : 8},
    {productId  : 105, productName : "Shrimp" ,productPrice : 200 , productStock : 15},
    {productId : 106, productName : "KingCrab" ,productPrice : 2000 , productStock : 3}
]


const renderProduct = (DisplaysItem) =>{
    productListContainer.innerHTML = "";

     DisplaysItem.forEach( item =>{
        const card = document.createElement("div")
        card.innerHTML = `<h1>${item.productName}</h1> <h1>${item.productPrice}</h1> <h1>${item.productStock} </h1> `
         
        const btn = document.createElement("button")
        btn.textContent = "Click"
        btn.addEventListener("click" , () =>{
            addProductToCart(item.productId)
        })

        card.appendChild(btn)
        productListContainer.appendChild(card)
     })
}

const addProductToCart = (selectedProductId) =>{
    const addProd = Items.find( item => item.productId === selectedProductId)
    const addcart = shoppingCartList.find(item => item.productId === selectedProductId)

    if(addProd.productStock <= 0){
       alert("Out of Stock")
       return;
    }

    if(addcart){
        addcart.qty++
    }else{
        shoppingCartList.push({
             productId :addProd.productId , 
            productName : addProd.productName ,
             productPrice : addProd.productPrice ,
             qty: 1 })
    }
   addProd.productStock--;   

    renderProduct(Items)
    renderShoppingCart();
}

const renderShoppingCart = () =>{
cartListContainer.innerHTML = "";;

let grandTotal = 0;

shoppingCartList.forEach(item =>{
   const subtotal =item.productPrice * item.qty;
    grandTotal += subtotal;

    const card2  = document.createElement("div");
     card2.innerHTML = `<h4>${item.productName}</h4>
     <h4>${item.qty}</h4>
     <h4>${subtotal}</h4>`
    
     const removebtn = document.createElement("button")
     removebtn.textContent = "Remove";
    removebtn.addEventListener("click",  () =>{
        removeFromCart(item.productId)
    })
    card2.appendChild(removebtn)
    cartListContainer.appendChild(card2)
     
}) 
totalPriceDisplay.textContent = grandTotal;
}

const removeFromCart = (selectedProductId) =>{
    const cartItem = shoppingCartList.find(item => item.productId === selectedProductId);
    const mainItem = Items.find(item => item.productId === selectedProductId);

    if (cartItem && mainItem) {
        mainItem.productStock += cartItem.qty;
    }
    
    shoppingCartList = shoppingCartList.filter(item => item.productId !== selectedProductId);
    
   
    renderProduct(Items);
    renderShoppingCart();
}

productSearchInput.addEventListener("input", () => {
    const searchValue = productSearchInput.value.toLowerCase().trim();
    const filtered = Items.filter( p =>{
        return p.productName.toLowerCase().includes(searchValue);
    } ) 
    renderProduct(filtered)
});


renderProduct(Items)