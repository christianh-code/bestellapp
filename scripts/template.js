let burgerImages = [
    "veggie-burger.png",
    "all-meat-burger.png",
    "beef-red-burger.png"
];

let pizzaImages = [
    "pizza-magherita.jpg",
    "pizza-chorico.png",
    "pizzafungi.png"
];

let saladImages = [
    "warm-beef-salad.png",
    "mini-green-salad.png",
    "seafood-salad.png"
];

function getMealTemplate(meal, image, index) {
    return `
        <article class="meal-card">
            <div class="meal-image-wrapper">
                <img class="meal-image" src="./assets/img/${image}" alt="${meal.name}">
            </div>
            <div class="meal-info">
                <h3>${meal.name}</h3>
                <p>${meal.description}</p>
            </div>
            <div class="meal-actions">
                <p>${meal.price.toFixed(2).replace(".", ",")} €</p>
                <button type="button" onclick="addToBasket('${meal.category}', ${index})">${getMealButtonText(meal)}</button>
            </div>
        </article>`;
}

function getMealButtonText(meal) {
    if (meal.amount > 0) {
        return "Added 1";
    }

    return "Add to basket";
}

function getEmptyBasketTemplate() {
    return `
        <p>
            Nothing here yet.<br />
            Go ahead and choose something delicious!
        </p>
        <img class="basket-icon" src="./assets/icons/basket.svg" alt="Shopping basket">
    `;
}

function getBasketMealTemplate(meal, index) {
    return `
        <div class="basket-item">
            <div class="basket-item-heading">
                <h3>${meal.amount} x ${meal.name}</h3>
                ${meal.amount > 1 ? getBasketDeleteTemplate(meal, index) : ""}
            </div>
            <div class="basket-item-bottom">
                <div class="basket-quantity">${getBasketQuantityTemplate(meal, index)}</div>
                <p>${(meal.price * meal.amount).toFixed(2).replace(".", ",")} €</p>
            </div>
        </div>`;
}

function getBasketQuantityTemplate(meal, index) {
    let decreaseButton = getBasketDeleteTemplate(meal, index);

    if (meal.amount > 1) {
        decreaseButton = `<button type="button" onclick="decreaseFromBasket('${meal.category}', ${index})" aria-label="Decrease quantity">−</button>`;
    }

    return `
        ${decreaseButton}
        <span>${meal.amount}</span>
        <button type="button" onclick="addToBasket('${meal.category}', ${index})" aria-label="Increase quantity">+</button>`;
}

function getBasketDeleteTemplate(meal, index) {
    return `
        <button class="basket-delete-button" type="button" onclick="removeFromBasket('${meal.category}', ${index})" aria-label="Remove meal">
            <img class="basket-delete-icon" src="./assets/icons/delete.svg" alt="">
        </button>`;
}

function getBasketSummaryTemplate(subtotal) {
    let deliveryFee = 4.99;
    let total = subtotal + deliveryFee;

    return `
        <div class="basket-summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2).replace(".", ",")} €</span>
        </div>
        <div class="basket-summary-row">
            <span>Delivery fee</span>
            <span>${deliveryFee.toFixed(2).replace(".", ",")} €</span>
        </div>
        <div class="basket-summary-row basket-total">
            <span>Total</span>
            <span>${total.toFixed(2).replace(".", ",")} €</span>
        </div>
        <button class="basket-buy-button" type="button" onclick="placeOrder()">
            Buy now (${total.toFixed(2).replace(".", ",")}€)
        </button>`;
}