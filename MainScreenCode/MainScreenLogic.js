const MAXPOKEMON = 151; 
const listWrapper = document.querySelector(".list-wrapper"); 
const listItem = document.querySelector(".list-item"); 
let allPokemon = []; 
const searchedResult = document.getElementById("pokemonNameSearch").value.toLowerCase();

const searchBar =  document.getElementById("pokemonNameSearch")

async function fetchPokemonData() {

    const pokemonImg = document.getElementById("mainCardImg"); 
    
    const displayPokemonName = document.getElementById("mainCardName");
    
    const pokemonID= document.getElementById("mainCardID");

    const cardContainer = document.getElementById("MainCardContainer"); 


    try{
        const pokemonName = document.getElementById("pokemonNameSearch").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`); 

        if (!response.ok){
            pokemonID.textContent = "";
            displayPokemonName.textContent = "Error Pokemon Doesn't exist";
            pokemonImg.style.display = "none"
            throw new Error("Pokemon does not exist");
        }
      
            const data = await response.json(); 
         
            pokemonImg.src=`https://raw.githubusercontent.com/jnovack/pokemon-svg/refs/heads/master/svg/${data.id}.svg`; 
            
            pokemonID.textContent = data.id; 
    
            displayPokemonName.textContent = pokemonName[0].toUpperCase() + pokemonName.substring(1, pokemonName.length); 


            cardContainer.style.display = "flex";
            cardContainer.addEventListener("click", async () =>{
                window.location.href = `/MainScreenCode/pokemonDetail.html?id=${data.id}`; 
            
        })

    }catch(error){
        console.error(error)
    }



    
}

async function pokemonlistLoader(){
    try{
        

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${MAXPOKEMON}`); 

        if (!response.ok){
            throw new Error("Pokemon list failed")
        }
            const data = await response.json(); 
            data.results.forEach(pokemon => {
                allPokemon.push(pokemon); // Use push to add each pokemon to the array
            });

            displayPokemonsList(allPokemon); 
    }catch(error){
        console.error(error)
    }

}

document.addEventListener("DOMContentLoaded", pokemonlistLoader); 
document.addEventListener("DOMContentLoaded", fetchPokemonById); 
function fetchPokemonById(id){
    if (id > 100){
        console.log("error your id is too large")
    }
    for(let i =0; i< id; i++){
        return allPokemon[i].name; 
    }
}

function displayPokemonsList(pokemon){
   listWrapper.innerHTML =""; 
    pokemon.forEach( pokemon =>{
        const pokemonID =  pokemon.url.split("/")[6]; 
        const listItem = document.createElement("div"); 
        listItem.className = "list-item"; 
        let pokemonName = pokemon.name; 
        pokemonName =  pokemonName[0].toUpperCase() + pokemonName.substring(1,pokemonName.length); 
        listItem.innerHTML = `
    
    
    <div class="card">
    <div class="img-wrap">
        <img src="https://raw.githubusercontent.com/jnovack/pokemon-svg/refs/heads/master/svg/${pokemonID}.svg"
            alt="${pokemon.name}">
    </div>
    <div class="name-wrap">
        <p class="body3-font">#${pokemonID}</p>
        <p class="pokeDisplayName">${pokemonName}</p>
    </div>
</div>


        `; 
        listItem.addEventListener("click", async () =>{
                window.location.href = `/MainScreenCode/pokemonDetail.html?id=${pokemonID}`; 
            
        })

        listWrapper.appendChild(listItem); 
    })

}

