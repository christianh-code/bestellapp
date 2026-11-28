function init() {
    restoreMealAmounts(burgers);
    restoreMealAmounts(pizzas);
    restoreMealAmounts(salads);
    renderBurgers();
    renderPizzas();
    renderSalads();
    renderBasket();
}

function renderBurgers() {
    let burgerList = document.getElementById("burgerList");
    burgerList.innerHTML = "";

    for (let i = 0; i < burgers.length; i++) {
        burgerList.innerHTML += getMealTemplate(burgers[i], burgerImages[i], i);
    }
}

function renderPizzas() {
    let pizzaList = document.getElementById("pizzaList");
    pizzaList.innerHTML = "";

    for (let i = 0; i < pizzas.length; i++) {
        pizzaList.innerHTML += getMealTemplate(pizzas[i], pizzaImages[i], i);
    }
}

function renderSalads() {
    let saladList = document.getElementById("saladList");
    saladList.innerHTML = "";

    for (let i = 0; i < salads.length; i++) {
        saladList.innerHTML += getMealTemplate(salads[i], saladImages[i], i);
    }
}


init();

function increaseMealAmount(meal) {
    meal.amount++;
    localStorage.setItem(`basket-${meal.category}-${meal.name}`, meal.amount);
    renderBasket();
}

function restoreMealAmounts(meals) {
    for (let i = 0; i < meals.length; i++) {
        let meal = meals[i];
        let savedAmount = localStorage.getItem(`basket-${meal.category}-${meal.name}`);
        if (savedAmount !== null) {
            meal.amount = Number(savedAmount);
        }
    }
}

function addToBasket(category, index) {
    if (category === "burger") {
        increaseMealAmount(burgers[index]);
        renderBurgers();
    }
    if (category === "pizza") {
        increaseMealAmount(pizzas[index]);
        renderPizzas();
    }
    if (category === "salad") {
        increaseMealAmount(salads[index]);
        renderSalads();
    }
}

function renderBasket() {
    let basketContent = document.getElementById("basketContent");
    basketContent.innerHTML = "";

    renderBasketCategory(burgers, basketContent);
    renderBasketCategory(pizzas, basketContent);
    renderBasketCategory(salads, basketContent);

    if (basketContent.innerHTML === "") {
        basketContent.innerHTML = getEmptyBasketTemplate();
    }
}

function renderBasketCategory(meals, basketContent) {
    for (let i = 0; i < meals.length; i++) {
        if (meals[i].amount > 0) {
            basketContent.innerHTML += getBasketMealTemplate(meals[i]);
        }
    }
}