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

function decreaseFromBasket(category, index) {
    if (category === "burger") {
        decreaseMealAmount(burgers[index]);
        renderBurgers();
    }
    if (category === "pizza") {
        decreaseMealAmount(pizzas[index]);
        renderPizzas();
    }
    if (category === "salad") {
        decreaseMealAmount(salads[index]);
        renderSalads();
    }
}

function decreaseMealAmount(meal) {
    if (meal.amount > 0) {
        meal.amount--;
        localStorage.setItem(`basket-${meal.category}-${meal.name}`, meal.amount);
        renderBasket();
    }
}

function removeFromBasket(category, index) {
    if (category === "burger") {
        removeMeal(burgers[index]);
        renderBurgers();
    }
    if (category === "pizza") {
        removeMeal(pizzas[index]);
        renderPizzas();
    }
    if (category === "salad") {
        removeMeal(salads[index]);
        renderSalads();
    }
}

function removeMeal(meal) {
    meal.amount = 0;
    localStorage.setItem(`basket-${meal.category}-${meal.name}`, meal.amount);
    renderBasket();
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
    renderBasketSummary();
    renderMobileBasket();
}

function renderBasketCategory(meals, basketContent) {
    for (let i = 0; i < meals.length; i++) {
        if (meals[i].amount > 0) {
            basketContent.innerHTML += getBasketMealTemplate(meals[i], i);
        }
    }
}

function calculateCategorySubtotal(meals) {
    let subtotal = 0;

    for (let i = 0; i < meals.length; i++) {
        subtotal += meals[i].price * meals[i].amount;
    }

    return subtotal;
}

function getBasketSubtotal() {
    let subtotal = calculateCategorySubtotal(burgers);
    subtotal += calculateCategorySubtotal(pizzas);
    subtotal += calculateCategorySubtotal(salads);

    return subtotal;
}

function renderBasketSummary() {
    let basketSummary = document.getElementById("basketSummary");
    let subtotal = getBasketSubtotal();
    basketSummary.innerHTML = "";

    if (subtotal > 0) {
        basketSummary.innerHTML = getBasketSummaryTemplate(subtotal);
    }
}

function renderMobileBasket() {
    let content = document.getElementById("mobileBasketContent");
    content.innerHTML = "";
    renderBasketCategory(burgers, content);
    renderBasketCategory(pizzas, content);
    renderBasketCategory(salads, content);
    if (content.innerHTML === "") {
        content.innerHTML = getEmptyBasketTemplate();
    }
    let summary = document.getElementById("mobileBasketSummary");
    let subtotal = getBasketSubtotal();
    summary.innerHTML = subtotal > 0 ? getBasketSummaryTemplate(subtotal) : "";
}

function openMobileBasket() {
    renderMobileBasket();
    document.getElementById("mobileBasket").showModal();
}

function closeMobileBasket() {
    document.getElementById("mobileBasket").close();
}

function clearMealAmounts(meals) {
    for (let i = 0; i < meals.length; i++) {
        meals[i].amount = 0;
        localStorage.removeItem(`basket-${meals[i].category}-${meals[i].name}`);
    }
}

function placeOrder() {
    if (getBasketSubtotal() <= 0) {
        return;
    }
    clearMealAmounts(burgers);
    clearMealAmounts(pizzas);
    clearMealAmounts(salads);
    renderBurgers();
    renderPizzas();
    renderSalads();
    renderBasket();
    openOrderConfirmation();
}

function openOrderConfirmation() {
    closeMobileBasket();
    document.getElementById("orderConfirmation").showModal();
}

function closeOrderConfirmation() {
    document.getElementById("orderConfirmation").close();
}

function getBasketQuantityButton(meal, index) {
    if (meal.amount > 1) {
        return getBasketDecreaseTemplate(meal, index);
    }

    return getBasketDeleteTemplate(meal, index);
}

init();