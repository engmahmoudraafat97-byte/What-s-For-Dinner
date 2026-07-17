 
 var btntry = document.querySelector("#btnTry") ;
 var image = document.querySelector("#image");
 var nameDinner =document.querySelector("#nameDinner");
 var title =document.querySelector("#title");
 var difficulty =document.querySelector("#difficulty");
 var category =document.querySelector("#category");
 var Ingredients =document.querySelector("#Ingredients");
 var Instructions =document.querySelector("#Instructions");
 var calories =document.querySelector("#calories");
 var protein =document.querySelector("#protein");
 var carbohydrates =document.querySelector("#carbohydrates");
 var fat =document.querySelector("#fat");
 var fiber =document.querySelector("#fiber");
 var sodium =document.querySelector("#sodium");
 var chefTips =document.querySelector("#chefTips")
 var review =document.querySelector("#review")
 var prepTime =document.querySelector("#prepTime")
 var cookTime =document.querySelector("#cookTime")
 var servings =document.querySelector("#servings")
  
let dinners = [
{
  image: "image/food1.jfif",
  name: "Chicken Stir-Fry",
  difficulty: "Easy",
  category: "Asian",
  title: "Quick and healthy stir-fry with colorful vegetables",
  ingredients: [
    "Chicken breast",
    "Bell peppers",
    "Broccoli",
    "Soy sauce",
    "Garlic",
    "Ginger"
  ],
  instructions: [
    "Slice the chicken.",
    "Cook chicken until golden.",
    "Add vegetables.",
    "Pour soy sauce.",
    "Cook for 5 minutes."
  ],
  nutrition: {
    calories: 520,
    protein: 35,
    carbohydrates: 28,
    fat: 18,
    fiber: 4,
    sodium: 620
  },
  chefTips: [
    "Use fresh vegetables.",
    "Cook on high heat.",
    "Don't overcook broccoli.",
    "Serve immediately."
  ],
  recipeInfo: {
    rating: 4.8,
    reviews: 230,
    prepTime: 15,
    cookTime: 20,
    servings: 4
  }
},

{
  image: "image/food2.jfif",
  name: "Caprese Sandwich",
  difficulty: "Easy",
  category: "Italian",
  title: "Fresh mozzarella, tomatoes and basil",
  ingredients: [
    "Ciabatta bread",
    "Mozzarella",
    "Tomatoes",
    "Pesto",
    "Basil"
  ],
  instructions: [
    "Toast bread.",
    "Spread pesto.",
    "Add cheese and tomatoes.",
    "Top with basil.",
    "Serve."
  ],
  nutrition: {
    calories: 480,
    protein: 22,
    carbohydrates: 48,
    fat: 22,
    fiber: 3,
    sodium: 680
  },
  chefTips: [
    "Use ripe tomatoes.",
    "Fresh basil is best.",
    "Toast lightly.",
    "Serve fresh."
  ],
  recipeInfo: {
    rating: 4.7,
    reviews: 189,
    prepTime: 10,
    cookTime: 5,
    servings: 2
  }
},

{
  image: "image/food3.jfif",
  name: "Beef Burger",
  difficulty: "Medium",
  category: "American",
  title: "Juicy homemade beef burger",
  ingredients: [
    "Ground beef",
    "Burger buns",
    "Cheese",
    "Tomato",
    "Lettuce"
  ],
  instructions: [
    "Shape patties.",
    "Season beef.",
    "Grill burgers.",
    "Add cheese.",
    "Assemble burger."
  ],
  nutrition: {
    calories: 650,
    protein: 40,
    carbohydrates: 32,
    fat: 34,
    fiber: 2,
    sodium: 890
  },
  chefTips: [
    "Don't press the burger.",
    "Use quality beef.",
    "Toast buns.",
    "Rest meat before serving."
  ],
  recipeInfo: {
    rating: 4.9,
    reviews: 540,
    prepTime: 20,
    cookTime: 15,
    servings: 4
  }
},

{
  image: "image/food4.jfif",
  name: "Grilled Salmon",
  difficulty: "Easy",
  category: "Seafood",
  title: "Healthy grilled salmon fillet",
  ingredients: [
    "Salmon",
    "Olive oil",
    "Garlic",
    "Lemon",
    "Parsley"
  ],
  instructions: [
    "Season salmon.",
    "Heat grill.",
    "Cook 4 minutes each side.",
    "Add lemon.",
    "Serve."
  ],
  nutrition: {
    calories: 430,
    protein: 38,
    carbohydrates: 4,
    fat: 26,
    fiber: 1,
    sodium: 340
  },
  chefTips: [
    "Don't overcook.",
    "Use fresh lemon.",
    "Oil the grill.",
    "Serve hot."
  ],
  recipeInfo: {
    rating: 4.8,
    reviews: 310,
    prepTime: 10,
    cookTime: 12,
    servings: 2
  }
},

{
  image: "image/food5.jfif",
  name: "Chicken Caesar Salad",
  difficulty: "Easy",
  category: "Salad",
  title: "Fresh Caesar salad with grilled chicken",
  ingredients: [
    "Chicken",
    "Lettuce",
    "Parmesan",
    "Croutons",
    "Caesar dressing"
  ],
  instructions: [
    "Grill chicken.",
    "Chop lettuce.",
    "Mix ingredients.",
    "Add dressing.",
    "Serve."
  ],
  nutrition: {
    calories: 390,
    protein: 32,
    carbohydrates: 15,
    fat: 18,
    fiber: 3,
    sodium: 450
  },
  chefTips: [
    "Use chilled lettuce.",
    "Add dressing before serving.",
    "Fresh parmesan tastes better.",
    "Serve cold."
  ],
  recipeInfo: {
    rating: 4.6,
    reviews: 150,
    prepTime: 15,
    cookTime: 10,
    servings: 2
  }
},

{
  image: "image/food6.jfif",
  name: "Pepperoni Pizza",
  difficulty: "Medium",
  category: "Italian",
  title: "Classic homemade pizza",
  ingredients: [
    "Pizza dough",
    "Tomato sauce",
    "Mozzarella",
    "Pepperoni"
  ],
  instructions: [
    "Roll dough.",
    "Spread sauce.",
    "Add toppings.",
    "Bake 15 minutes."
  ],
  nutrition: {
    calories: 710,
    protein: 30,
    carbohydrates: 62,
    fat: 34,
    fiber: 3,
    sodium: 980
  },
  chefTips: [
    "Preheat oven well.",
    "Don't overload toppings.",
    "Use pizza stone.",
    "Serve hot."
  ],
  recipeInfo: {
    rating: 4.9,
    reviews: 610,
    prepTime: 25,
    cookTime: 15,
    servings: 4
  }
},

{
  image: "image/food7.jfif",
  name: "Shrimp Pasta",
  difficulty: "Medium",
  category: "Italian",
  title: "Creamy garlic shrimp pasta",
  ingredients: [
    "Shrimp",
    "Pasta",
    "Cream",
    "Garlic",
    "Butter"
  ],
  instructions: [
    "Cook pasta.",
    "Cook shrimp.",
    "Make sauce.",
    "Mix together."
  ],
  nutrition: {
    calories: 590,
    protein: 34,
    carbohydrates: 50,
    fat: 24,
    fiber: 3,
    sodium: 620
  },
  chefTips: [
    "Cook shrimp quickly.",
    "Reserve pasta water.",
    "Use fresh garlic.",
    "Serve immediately."
  ],
  recipeInfo: {
    rating: 4.8,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4
  }
},

{
  image: "image/food8.jfif",
  name: "Tacos",
  difficulty: "Easy",
  category: "Mexican",
  title: "Spicy beef tacos",
  ingredients: [
    "Taco shells",
    "Ground beef",
    "Cheese",
    "Lettuce",
    "Tomato"
  ],
  instructions: [
    "Cook beef.",
    "Warm shells.",
    "Fill tacos.",
    "Add toppings."
  ],
  nutrition: {
    calories: 450,
    protein: 25,
    carbohydrates: 35,
    fat: 20,
    fiber: 4,
    sodium: 550
  },
  chefTips: [
    "Warm shells first.",
    "Add salsa.",
    "Use fresh vegetables.",
    "Serve immediately."
  ],
  recipeInfo: {
    rating: 4.5,
    reviews: 170,
    prepTime: 15,
    cookTime: 10,
    servings: 3
  }
},

{
  image: "image/food9.jfif",
  name: "Chicken Curry",
  difficulty: "Medium",
  category: "Indian",
  title: "Rich and creamy chicken curry",
  ingredients: [
    "Chicken",
    "Curry paste",
    "Coconut milk",
    "Onion",
    "Garlic"
  ],
  instructions: [
    "Cook onions.",
    "Add chicken.",
    "Add curry paste.",
    "Pour coconut milk.",
    "Simmer."
  ],
  nutrition: {
    calories: 560,
    protein: 36,
    carbohydrates: 18,
    fat: 30,
    fiber: 4,
    sodium: 610
  },
  chefTips: [
    "Adjust spice level.",
    "Serve with rice.",
    "Use fresh coriander.",
    "Cook slowly."
  ],
  recipeInfo: {
    rating: 4.8,
    reviews: 355,
    prepTime: 20,
    cookTime: 30,
    servings: 4
  }
},

{
  image: "image/food10.jfif",
  name: "Chocolate Cake",
  difficulty: "Medium",
  category: "Dessert",
  title: "Soft and rich chocolate cake",
  ingredients: [
    "Flour",
    "Cocoa",
    "Eggs",
    "Sugar",
    "Butter"
  ],
  instructions: [
    "Mix ingredients.",
    "Pour into pan.",
    "Bake.",
    "Cool completely.",
    "Decorate."
  ],
  nutrition: {
    calories: 420,
    protein: 6,
    carbohydrates: 58,
    fat: 18,
    fiber: 2,
    sodium: 260
  },
  chefTips: [
    "Don't overmix.",
    "Use quality cocoa.",
    "Cool before frosting.",
    "Store covered."
  ],
  recipeInfo: {
    rating: 4.9,
    reviews: 430,
    prepTime: 20,
    cookTime: 35,
    servings: 8
  }
}
];
 var box = "";
 
btntry.addEventListener("click",function(e){
  let randomNumber = Math.floor(Math.random() * 10);


console.log(randomNumber);
image.src = dinners[randomNumber].image ;
  nameDinner.innerHTML=dinners[randomNumber].name;
  title.innerHTML=dinners[randomNumber].title;
  difficulty.innerHTML=dinners[randomNumber].difficulty;
  category.innerHTML=dinners[randomNumber].category;
  for(var i=0 ;i< dinners[randomNumber].ingredients.length ;i++)
  {
       box += `<li class=" d-flex">
                                            <span class=" icon-numberIngredients  ">${i+1}</span>${dinners[randomNumber].ingredients[i]}
                                        </li>  `;
  }
  Ingredients.innerHTML=box;
  box ="";
  for(var i=0 ;i< dinners[randomNumber].instructions.length ;i++)
  {
       box += `<li class=" d-flex pe-4">
                                        <span class=" icon-numberInstructions rounded-4  ">${i+1}</span>${ dinners[randomNumber].instructions[i]}.
                                    </li> `;
  }
  Instructions.innerHTML=box;

  calories.innerHTML=dinners[randomNumber].nutrition.calories;
  protein.innerHTML=dinners[randomNumber].nutrition.protein;
  carbohydrates.innerHTML=dinners[randomNumber].nutrition.carbohydrates;
  fat.innerHTML=dinners[randomNumber].nutrition.fat;
  fiber.innerHTML=dinners[randomNumber].nutrition.fiber;
  sodium.innerHTML=dinners[randomNumber].nutrition.sodium;



 
  box ="";
  for(var i=0 ;i< dinners[randomNumber].chefTips.length ;i++)
  {
       box += `<div
                                        class="d-flex flex-row bg-main justify-content-start align-items-center p-3 rounded-4  mb-3  borderChefList     ">
                                        <div class="d-flex justify-content-center align-items-center icon-rightchef ">
                                            <i class="fa-solid fa-check text-white "></i>
                                        </div>
                                        <p>${dinners[randomNumber].chefTips}</p>
                                    </div>`;
  }
  chefTips.innerHTML=box;
 
   console.log(dinners[randomNumber].chefTips.length);
  
   review.innerHTML = `  <i class="fa-solid fa-star me-2"
                            style="color: rgb(231, 228, 19);"></i>${dinners[randomNumber].recipeInfo.rating}<span class="small-text" >(${dinners[randomNumber].recipeInfo.reviews}
                            reviews)</span>   `
 
          
    prepTime.innerHTML=dinners[randomNumber].recipeInfo.prepTime;
  cookTime.innerHTML=dinners[randomNumber].recipeInfo.cookTime;
  servings.innerHTML=dinners[randomNumber].recipeInfo.servings;



  box="";

});