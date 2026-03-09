import menuArray from `/data.js`


const menuHtml = menuArray.map(function(food){
    
    return `
   
    <div class= "container">
    
    <div class= "emoji">
    <h1>${food.emoji}</h1>
    </div>
 
    <div class= "text">
    <p class="title">${food.name}</p>
    <p class="ingredients">${food.ingredients}</p>
    <p class="price">${food.price}</p>
    </div>
 

  
  <button id="add-btn">+</button>
    </div>
     
            
    `
    
    
    
})

document.getElementById('container').innerHTML = menuHtml



let btn = document.getElementById('add-btn')
btn.addEventListener('click', function(){
  let orderarray = []
  return `<p>${food.name}</p>`
})


