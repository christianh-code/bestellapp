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
            <img class="meal-image" src="./assets/img/${image}" alt="${meal.name}">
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

function getBasketMealTemplate(meal) {
    return `
        <div class="basket-item">
            <h3>${meal.amount} x ${meal.name}</h3>
            <p>${(meal.price * meal.amount).toFixed(2).replace(".", ",")} €</p>
        </div>`;
}