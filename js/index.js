function shippingCost() {
    let orderTotal = Number (document.getElementById("totalOrder").Value);
    let isPremium = document.getElementById("isPremium").Value === "true"

    if (isPremium || orderTotal > 20){
        document.getElementById("shippingCost").textContent = "the shipping cost is free"
    }else{
        document.getElementById("shippingCost").textContent="the shipping cost is a $2 dollars"
    }
}