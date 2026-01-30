let group = [];

window.onload = () => {
    loadDrinks("margarita");
}

function loadDrinks(searchText){
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
        .then(res => res.json())
        .then(data => displayDrinks(data.drinks?.slice(0,8)));
}

function searchDrink(){
    const value = document.getElementById("searchInput").value;
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${value}`)
        .then(res => res.json())
        .then(data => {
            if (!data.drinks) {
                document.getElementById("drink-container").innerHTML = "<h3>Not Found</h3>";
            } else {
                displayDrinks(data.drinks);
            }
        });
}

function displayDrinks(drinks){
    const container = document.getElementById("drink-container");
    container.innerHTML = "";
    drinks.forEach(drink => {
        const div = document.createElement("div")
        div.className = "card";
        div.innerHTML = `
            <img src="${drink.strDrinkThumb}">
            <h4>${drink.strDrink}</h4>
            <p>Category: ${drink.strCategory}</p>
            <p>${drink.strInstructions ? drink.strInstructions.slice(0,15) : "No instructions"}...</p>
            <button onclick="addToGroup('${drink.strDrink}')">Add to Cart</button>
            <button onclick="showDetails(${drink.idDrink})">Details</button>
        `;
        container.appendChild(div);
    });
}

function addToGroup(name){
    if(group.length >= 7){
        alert("You can not add more than 7 drinks");
        return;
    }
    group.push(name);
    document.getElementById("count").innerText = group.length;

    const li = document.createElement("li");
    li.innerText = name;
    document.getElementById("group-list").appendChild(li);
}

function showDetails(id){
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {
            const d = data.drinks[0];
            document.getElementById("modal-body").innerHTML = `
                <h2>${d.strDrink}</h2>
                <p>Category: ${d.strCategory}</p>
                <p>Alcoholic: ${d.strAlcoholic}</p>
                <p>Glass: ${d.strGlass}</p>
            `;
            document.getElementById("modal").style.display = "block";
        });
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
}