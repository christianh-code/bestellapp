function init() {
    renderBurgers();
    renderPizzas();
    renderSalads();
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

function addToBasket(category, index) {
    if (category === "burger") {
        burgers[index].amount++;
    }
    if (category === "pizza") {
        pizzas[index].amount++;
    }
    if (category === "salad") {
        salads[index].amount++;
    }
    console.log("Burgers:", burgers);
    console.log("Pizzas:", pizzas);
    console.log("Salads:", salads);
}

init();