
const menuBtn = document.getElementById("menu-btn");
const navigation = document.getElementById("navigation");

if (menuBtn && navigation) {
    menuBtn.addEventListener("click", function() {
        navigation.classList.toggle("active");
    });

    document.querySelectorAll("#navigation a").forEach(function(link) {
        link.addEventListener("click", function() {
            navigation.classList.remove("active");
        });
    });
}

const orderForm = document.getElementById("order-form");
const confirmationMessage = document.getElementById("confirmation-message");
const newOrderBtn = document.getElementById("new-order-btn");

if (orderForm && confirmationMessage) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const customer = document.getElementById("customer").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const craft = document.getElementById("craft").value;
        const item = document.getElementById("item").value.trim();
        const quantity = document.getElementById("quantity").value;
        const custom = document.getElementById("custom").value.trim();
        const address = document.getElementById("address").value.trim();
        const notes = document.getElementById("notes").value.trim();

        document.getElementById("confirmed-name").textContent = customer;
        document.getElementById("confirmed-name-summary").textContent = customer;
        document.getElementById("confirmed-email").textContent = email;
        document.getElementById("confirmed-phone").textContent = phone;
        document.getElementById("confirmed-craft").textContent = craft;
        document.getElementById("confirmed-item").textContent = item;
        document.getElementById("confirmed-quantity").textContent = quantity;
        document.getElementById("confirmed-custom").textContent = custom || "None provided";
        document.getElementById("confirmed-address").textContent = address;
        document.getElementById("confirmed-notes").textContent = notes || "None provided";

        confirmationMessage.style.display = "block";
        orderForm.style.display = "none";

        confirmationMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

if (newOrderBtn && orderForm && confirmationMessage) {
    newOrderBtn.addEventListener("click", function() {
        orderForm.reset();
        orderForm.style.display = "block";
        confirmationMessage.style.display = "none";

        orderForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}
