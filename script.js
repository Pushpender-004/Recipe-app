let searchBox = document.querySelector('.searchBox')
let searchBtn = document.querySelector('.searchBtn')
let recipeContainer = document.querySelector('.recipeContainer')
let recipeDetailContent = document.querySelector('.recipe-detail-content')
let recipeCloseBtn = document.querySelector('.recipe-close-btn')

// FETCH RECIPES
const fetchRecipe = async (query) => {
    recipeContainer.innerHTML = "<h2>Loading...</h2>"

    try {
         const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
         const response = await data.json();

        recipeContainer.innerHTML = ""

        if (!response.meals) {
            recipeContainer.innerHTML = "<h2>No recipes found 😢</h2>"
            return;
        }

        response.meals.forEach(meal => {
            const recipeDiv = document.createElement('div')
            recipeDiv.classList.add('recipe')

            recipeDiv.innerHTML = `
                <img src="${meal.strMealThumb}">
                <h3>${meal.strMeal}</h3>
                <p><span>${meal.strArea}</span> Dish</p>
                <p>Category: <span>${meal.strCategory}</span></p>
            `

            const button = document.createElement('button')
            button.textContent = 'View Recipe'

            // CLICK EVENT
            button.addEventListener('click', () => {
                openRecipePopup(meal)
            })

            recipeDiv.appendChild(button)
            recipeContainer.appendChild(recipeDiv)
        });

    } catch (error) {
        recipeContainer.innerHTML = "<h2>Error fetching recipes ⚠️</h2>"
        console.log(error)
    }
}

// OPEN POPUP (FULL DETAILS)
const openRecipePopup = (meal) => {

    let ingredients = ""

    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`
        }
    }
        // <img src="${meal.strMealThumb}" style="width:100%; border-radius:10px; margin:10px 0;">

    recipeDetailContent.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" class="popup-img">
        
        <h3>Ingredients:</h3>
        <ul>${ingredients}</ul>

        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
    `

    recipeDetailContent.parentElement.style.display = "block"
}

// CLOSE POPUP
recipeCloseBtn.addEventListener('click', () => {
    recipeDetailContent.parentElement.style.display = 'none'
})

// SEARCH BUTTON
searchBtn.addEventListener('click', function (e) {
    e.preventDefault()
    const searchInput = searchBox.value.trim()

    if (!searchInput) {
        recipeContainer.innerHTML = "<h2>Please enter something 😅</h2>"
        return;
    }

    fetchRecipe(searchInput)
})

// ENTER KEY SUPPORT
searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault()
        fetchRecipe(searchBox.value.trim())
    }
})