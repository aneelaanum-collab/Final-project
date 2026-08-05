// Recipe Finder App ( TheMealLDB API)

//Select DOM Elements
const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-Container');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');
const logo = document.querySelector('.logo');

// function to get recipes
const fetchRecipes = async (query) => {
    //Show loading text while fetching data
    recipeContainer.innerHTML = '<h2>Fetching recipes...</h2>';
    try {
       // Fetch recipe data from TheMealDB public API
        const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        const response = await data.json();

        recipeContainer.innerHTML = '';
        // Handle Case: No results found
        if (!response.meals) {
            recipeContainer.innerHTML = `<h2>No results found for "${query}".</h2>`;
            return;
        }
        //display each meal
        response.meals.forEach(meal => {
            const recipeDiv = document.createElement('div');
            recipeDiv.classList.add('recipe');
           // Recipe card layout
            recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p><span>${meal.strArea}</span> dish</p>
            <p>Belongs to <span>${meal.strCategory}</span> Category</p>
         `;
            // Create "View Recipe" button
            const button = document.createElement('button');
            button.textContent = "View Recipe";
            recipeDiv.appendChild(button);

            // Add click Event to open details popup
            button.addEventListener('click', () => {
                openRecipePopup(meal);
            })
            // Add recipe card to main container
            recipeContainer.appendChild(recipeDiv);
        });

    } catch (error) {
        // Log error to console for debugging
        console.error('Error fetching recipes:', error);
        recipeContainer.innerHTML = `<h2>⚠️ Error fetching recipes. Please try again later.</h2>`;
    }

}
// Function to fetch ingredients and measurements
const fetchIngredients = (meal) => {
    let ingredientsList = "";
    // TheMealDB provides up to 20 ingredients per meal
    for(let i = 1; i <=20; i++){
        const ingredient = meal[`strIngredient${i}`];
        if(ingredient){
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredient}</li>`;
        }
        else{
            break; // Stop when there are no more ingredients
        }
    }
    return ingredientsList;
}

// Function: Open Recipe Detail Popup
const openRecipePopup = (meal) => {
    recipeDetailsContent.innerHTML = `
       <h2 class="recipeName">${meal.strMeal}</h2>
       <h3>ingredients</h3>
       <ul class="ingredientList">${fetchIngredients(meal)}</ul>
       <div class="recipeInstructions">
          <h3>instructions:</h3>
          <p>${meal.strInstructions}</p>
       </div>   
    `;
    // Display the popup
    recipeDetailsContent.parentElement.style.display = 'block';

}
//Event Listener: Close Recipe Popup
recipeCloseBtn.addEventListener('click', () => {
    recipeDetailsContent.parentElement.style.display = 'none';
})

// Event Listener: Search Button Click
searchBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent form from reloading the page
    const searchInput = searchBox.value.trim();

    if (!searchInput) {
        recipeContainer.innerHTML = `<h2> Type the meal in the box.</h2>`;
        return;
    }
    // Fetch recipes from API
    fetchRecipes(searchInput);
})

// Display recipes on homepage
logo.addEventListener('click', () => {
    fetchRecipes('a');
});