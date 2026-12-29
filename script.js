var products = [
    {
    id: 1,
    name: "Notebook",
    price: 120,
    category: "Stationery",
    image: "📓"
    },
    {
    id: 2,
    name: "Pen Pack",
    price: 80,
    category: "Stationery",
    image: "🖊️"
    },
    {
    id: 3,
    name: "Desk Lamp",
    price: 650,
    category: "Electronics",
    image: "💡"
    },
    {
    id: 4,
    name: "Water Bottle",
    price: 250,
    category: "Accessories",
    image: "🍶"
    },
    {
    id: 5,
    name: "Headphones",
    price: 899,
    category: "Electronics",
    image: "🎧"
    },
    {
    id: 6,
    name: "Backpack",
    price: 750,
    category: "Accessories",
    image: "🎒"
    },
    {
    id: 7,
    name: "Wrist Watch",
    price: 1200,
    category: "Accessories",
    image: "⌚"
    },
    {
    id: 8,
    name: "Keyboard",
    price: 950,
    category: "Electronics",
    image: "⌨️"
    }
    ];
    
    var cart = {};
    
    var productContainer = document.getElementById("product-container");
    
     
    function displayProducts() {
    
    products.forEach(function(product) {
    
        var card = document.createElement("div");
    
        card.classList.add("product-card");
    
        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;
    
        productContainer.appendChild(card);
    });
    
    }
    function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    console.log(cart);
    updateCart()
    }
    function removeFromCart(id){
        
        delete cart[id];
        console.log(cart);
        updateCart();
    }
    function updateCart() {
        var cartItems = document.getElementById("cart-items");
        cartItems.innerHTML = "";    
        var count = 0;
        var subtotal = 0;    
        products.forEach(function(product) {    
            var quantity = cart[product.id] || 0;    
            count = count + quantity;    
            subtotal = subtotal + (product.price * quantity);    
            if (quantity > 0) {    
                var item = document.createElement("div");    
                item.innerHTML = `
                <p><br>
                    ${product.name}
                    Quantity: ${quantity}
                    Price: ₹${product.price * quantity}
                </p>
                <br>
                <button onclick="removeFromCart(${product.id})">
                    Remove
                </button>
            `;
                cartItems.appendChild(item);
            }
    
        });
    
        if (count === 0) {
            cartItems.innerHTML = "<p>Your cart is empty</p>";
        }
        var delivery = subtotal > 0 ? 50 : 0;    
        var total = subtotal + delivery;    
        document.getElementById("cart-count").textContent = count;    
        document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);    
        document.getElementById("delivery").textContent = "₹" + delivery.toFixed(2);    
        document.getElementById("total").textContent = "₹" + total.toFixed(2);
    
    }
    
    var checkoutBtn=document.getElementById("checkout-btn");
    var checkoutModal=document.getElementById("checkout-modal");
    var checkoutDetails=document.getElementById("checkout-details");
    var checkoutTotal=document.getElementById("checkout-total");
    var closeModal=document.getElementById("close-modal");
    
    checkoutBtn.addEventListener("click",function(){
        if(Object.keys(cart).lenght=="0"){
            alert("Your cart is empty! Please add Products");
            return;
        }
        checkoutDetails.innerHTML="";
        products.forEach(function(product){
            var quantity= cart[product.id] ||0;
            if(quantity>0){
                var item=document.createElement("p");
                item.textContent=product.name + " x "+quantity + "= ₹"+(product.price* quantity);
                checkoutDetails.appendChild(item);
            }
        });
        var subtotal=0;
        products.forEach(function(product){
            var quantity=cart[product.id]||0;
            subtotal += product.price * quantity;
        });
        var delivery=subtotal>0?50:0;
        var total=subtotal +delivery;
        checkoutTotal.textContent="Final Amount: ₹"+total.toFixed(2);

        checkoutModal.showModal();
    });
    closeModal.addEventListener("click",function(){
        checkoutModal.close();
    });
    displayProducts();