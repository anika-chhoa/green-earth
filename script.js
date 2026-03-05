const treesContainer=document.getElementById("trees-container");
const loadSpinner=document.getElementById("load-spinner");
const allTree=document.getElementById("all-trees");
let cart=[];



const categories= async ()=>{
    const catUrl="https://openapi.programming-hero.com/api/categories";
    const res=await fetch(catUrl);
    const json=await res.json();
    displayCategories(json.categories);
}
categories();



const displayCategories=(categories)=>{
    const categoriesContainer=document.getElementById("categories-container");
    categoriesContainer.innerHTML="";

    categories.forEach(category=>{
        const div=document.createElement("div");
        div.innerHTML=`
        <button onclick="selectCategory(${category.id},this)" id="${category.category_name}" class="btn btn-outline w-full">${category.category_name}</button>
        `
        categoriesContainer.appendChild(div)
    })
}

const selectCategory= async (id,button)=>{
    const allBtns=document.querySelectorAll("#categories-container button, #all-trees");
    allBtns.forEach(btn=>{
        btn.classList.remove("btn-success");
        btn.classList.add("btn-outline")
    })

    button.classList.add("btn-success");
    button.classList.remove("btn-outline");
    
    const res=await fetch(`https://openapi.programming-hero.com/api/category/${id}`);
    const json=await res.json();
    displayTrees(json.plants);
}

const showAllTrees=()=>{
    const allBtns=document.querySelectorAll("#categories-container button, #all-trees");
    allBtns.forEach(btn=>{
        btn.classList.remove("btn-success");
        btn.classList.add("btn-outline")
    })

    allTree.classList.add("btn-success");
    allTree.classList.remove("btn-outline");
    allTrees();
}

const removeLoadSpinner=(load)=>{
    if(load){
        loadSpinner.classList.remove("hidden");
        treesContainer.classList.add("hidden")
    }else{
        loadSpinner.classList.add("hidden");
        treesContainer.classList.remove("hidden")


    }
}

const allTrees=async ()=>{
    removeLoadSpinner(true);
    const res=await fetch ("https://openapi.programming-hero.com/api/plants");
    const json=await res.json();
    displayTrees(json.plants);
}
allTrees();

// {
// "id": 1,
// "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
// "name": "Mango Tree",
// "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
// "category": "Fruit Tree",
// "price": 500
// }

const displayTrees=(trees)=>{
    
    treesContainer.innerHTML="";

    trees.forEach(tree=>{
        const div=document.createElement("div");
        div.innerHTML=`
        <div class="card bg-base-100 shadow-sm w-full h-full">
              <figure class="p-3">
                <img
                  src="${tree.image}"
                  onclick="showDetails(${tree.id})"
                  class="rounded-xl h-48 w-full object-cover cursor-pointer"
                />
              </figure>
              <div class="card-body pt-2">
                <h2 onclick="showDetails(${tree.id})" id="title" class="card-title cursor-pointer hover:text-green-600">${tree.name}</h2>
                <p class="text-left line-clamp-2 w-full">
                  ${tree.description}
                </p>
                <div id="fruit-details" class="flex justify-between mb-1">
                    <div id="tree-category" class="bg-green-200 rounded-xl px-3">${tree.category}</div>
                    <div><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</div>
                </div>
                <div class="card-actions">
                  <button onclick="addToCart(${tree.id},'${tree.name}',${tree.price})" class="btn btn-success w-full">Add to Cart</button>
                </div>
              </div>
            </div>
        `
        treesContainer.appendChild(div);
    })
    removeLoadSpinner(false);
}

const title=document.getElementById("title");
const treeDetails=document.getElementById("tree-details");

// { id: 1, 
// image: "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg", 
// name: "Mango Tree", 
// description: "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.", 
// category: "Fruit Tree", 
// price: 500 }
const showDetails=async (id)=>{
    treeDetails.showModal();

    const res=await fetch(`https://openapi.programming-hero.com/api/plant/${id}`);
    const json=await res.json();
    displayDetails(json.plants);
}

const displayDetails=(plant)=>{
    treeDetails.innerHTML="";

    const div=document.createElement("div");
    div.innerHTML=`
    <div class="modal-box">
            <form method="dialog">
              <button
                class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              >
                ✕
              </button>
            </form>
            <h3 class="text-lg text-left text-green-500 font-bold">Tree Details</h3>
             <figure class="p-3">
                <img
                  src="${plant.image}"
                  class="rounded-xl h-52 w-full object-cover"
                />
              </figure>
                <h2 onclick="showDetails(${plant.id})" id="title" class="card-title">${plant.name}</h2>
                <p class="text-left line-clamp-2 w-full">
                  ${plant.description}
                </p>
                
                    <div id="tree-category" class="text-left"><span class="font-bold">Category: </span>${plant.category}</div>
                    <div class="font-bold text-left"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</div>
                
            
          </div>
    `
    treeDetails.appendChild(div)
}

const totalPrice=document.getElementById("total-price");
    const cartContainer=document.getElementById("cart-container");

const addToCart=(id,name,price)=>{

    const existingItem=cart.find(item=> item.id===id);

    if(existingItem){
        existingItem.quantity+=1;
    }else{
        cart.push({
        id,
        name,
        price,
        quantity:1
    })
    }

    

    updateCart();
    updateTotal();
    
}
let totalAmount=0;

const updateTotal=()=>{
    totalAmount=0;
    cart.forEach(item=>{
        totalAmount+=Number(item.price)*Number(item.quantity);
    })
    totalPrice.textContent=totalAmount;
}

const updateCart=()=>{
    cartContainer.innerHTML="";

    cart.forEach(item=>{
        const div=document.createElement("div");
    div.innerHTML=`
    <div class="card card-body bg-slate-100">
                    <div class="flex justify-between items-center">
                        <div class="">
                            <h2>${item.name}</h2>
                            <p id="amount">${item.price} * ${item.quantity}</p>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="btn btn-ghost">X</button>
                    </div>
                </div>
    `
    cartContainer.appendChild(div);
    })
    
}

const removeFromCart=(treeId)=>{
    const updateItem=cart.filter(item=>item.id!=treeId);
    cart=updateItem;
    updateCart();
    updateTotal();
}