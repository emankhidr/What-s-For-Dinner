function openTab(tabId, btn) {
    var contents = document.getElementsByClassName("tab-content");
    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.add("d-none");
    }

    document.getElementById(tabId).classList.remove("d-none");

    var buttons = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    btn.classList.add("active");
}

var container = document.getElementById("items-container");
var boxes = container.getElementsByClassName("small-box");

for (var i = 0; i < boxes.length; i++) {
    boxes[i].innerText = i + 1;
    console.log("box " + (i+1) + " set");
}
var container = document.getElementById("items-container2");
var boxes = container.getElementsByClassName("big-box");

for (var i = 0; i < boxes.length; i++) {
    boxes[i].innerText = i + 1;
    console.log("box " + (i+1) + " set");
}
var recipes = [
    {
        name: "Creamy Spaghetti Carbonara",
        image: "./images/Spaghetti.jpg",
        level: "Easy",
        country: "Italian",
        about: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        ingredients: ["400g spaghetti pasta","200g pancetta or guanciale, diced","4 large eggs","100g Pecorino Romano cheese, grated","50g Parmesan cheese, grated","Freshly ground black pepper","Salt for pasta water"],
        instructions: ["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.","While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.","In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.","Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.","Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.","Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"],
        tips: ["Use room temperature eggs for a smoother sauce consistency","Work quickly when mixing eggs with hot pasta to avoid scrambling","Reserve extra pasta water - it's the secret to perfect creaminess","Freshly grated cheese makes all the difference in flavor"],
        nutrition: ["520 kcal","28 g","62 g","18 g","3 g","680 mg"]
    },
    {
        name: "Grilled Chicken Salad",
        image: "./images/Grilled-Chicken-V1-768x1024.jpeg",
        level: "Medium",
        country: "American",
        about: "Healthy salad with grilled chicken, veggies, and dressing",
        ingredients: ["200g grilled chicken breast","Mixed salad greens","Cherry tomatoes","Cucumber","Avocado","Olive oil and lemon dressing"],
        instructions: ["Grill the chicken until fully cooked.","Chop vegetables and mix in a large bowl.","Slice chicken and place on top of salad.","Drizzle with olive oil and lemon dressing.","Serve immediately."],
        tips: ["Use fresh vegetables for best taste","Marinate chicken for more flavor","Add nuts for extra crunch","Keep dressing light for a healthy option"],
        nutrition: ["350 kcal","30 g","12 g","18 g","5 g","450 mg"]
    },
    {
        name: "Chocolate Brownies",
        image: "./images/Chocolate Brownies.jpg",
        level: "Easy",
        country: "Dessert",
        about: "Rich and fudgy chocolate brownies",
        ingredients: ["200g dark chocolate","150g butter","200g sugar","3 large eggs","100g flour","1 tsp vanilla extract"],
        instructions: ["Preheat oven to 180°C.","Melt chocolate and butter together.","Whisk eggs and sugar, then add chocolate mixture.","Fold in flour and vanilla extract.","Pour into a baking tray and bake for 25 minutes.","Cool and cut into squares."],
        tips: ["Use high-quality chocolate","Do not overbake for fudgy texture","Let brownies cool before cutting","Add nuts for extra flavor"],
        nutrition: ["450 kcal","6 g","55 g","22 g","3 g","120 mg"]
    },
    {
        name: "Veggie Stir Fry",
        image: "./images/Veggie Stir Fry.jpg",
        level: "Medium",
        country: "Asian",
        about: "Quick and colorful vegetable stir fry with sauce",
        ingredients: ["Broccoli florets","Carrots","Bell peppers","Soy sauce","Garlic","Ginger","Sesame oil"],
        instructions: ["Heat sesame oil in a wok.","Add garlic and ginger, stir for 1 minute.","Add vegetables and stir fry for 5-7 minutes.","Add soy sauce and cook for 2 more minutes.","Serve hot with rice or noodles."],
        tips: ["Use fresh vegetables","Cook on high heat for crispiness","Do not overcrowd the wok","Serve immediately for best taste"],
        nutrition: ["280 kcal","8 g","35 g","12 g","7 g","600 mg"]
    }
]

function changeRecipe() {
    var index = Math.floor(Math.random() * recipes.length)
    var recipe = recipes[index]

    var imgs = document.getElementsByClassName("recipe-img")
    for(var i=0;i<imgs.length;i++){
        imgs[i].style.backgroundImage = "url('"+recipe.image+"')"
    }

    var names = document.getElementsByClassName("recipe-name")[0].getElementsByTagName("h3")
    names[0].innerText = recipe.name

    var abouts = document.getElementsByClassName("about-recipe")
    for(var i=0;i<abouts.length;i++){
        abouts[i].innerText = recipe.about
    }

    var levels = document.getElementsByClassName("level")
    for(var i=0;i<levels.length;i++){
        levels[i].innerText = recipe.level
    }

    var countries = document.getElementsByClassName("country")
    for(var i=0;i<countries.length;i++){
        countries[i].innerText = recipe.country
    }

    var ingredientsContainer = document.getElementsByClassName("ms-3")[0]
    ingredientsContainer.innerHTML = ""
    for(var i=0;i<recipe.ingredients.length;i++){
        ingredientsContainer.innerHTML += "<div class='line'><div class='small-box'>"+(i+1)+"</div><span>"+recipe.ingredients[i]+"</span></div>"
    }

    var instructionsContainer = document.getElementsByClassName("ms-3")[1]
    instructionsContainer.innerHTML = ""
    for(var i=0;i<recipe.instructions.length;i++){
        instructionsContainer.innerHTML += "<div class='line'><div class='big-box'>"+(i+1)+"</div><span>"+recipe.instructions[i]+"</span></div>"
    }

    var tipsContainer = document.getElementsByClassName("instructions-container")[0]
    tipsContainer.innerHTML = ""
    for(var i=0;i<recipe.tips.length;i++){
        tipsContainer.innerHTML += "<div class='instruction'><div class='icon-circle'><i class='fa-solid fa-check'></i></div><p>"+recipe.tips[i]+"</p></div>"
    }

    var nutritionDivs = document.getElementsByClassName("nutrition")
    var keys = ["Calories","Protein","Carbohydrates","Fat","Fiber","Sodium"]
    for(var i=0;i<nutritionDivs.length;i++){
        var children = nutritionDivs[i].children
        for(var j=0;j<children.length;j++){
            children[j].getElementsByClassName("weight")[0].innerText = recipe.nutrition[i*2+j]
        }
    }
}

var btns = document.getElementsByClassName("change")
for(var i=0;i<btns.length;i++){
    btns[i].onclick = changeRecipe
}
