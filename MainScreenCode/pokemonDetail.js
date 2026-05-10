let currentPokemon = null;

document.addEventListener("DOMContentLoaded", () => {
    const MAX_POKEMON = 151;
    const pokemonID = new URLSearchParams(window.location.search).get("id");
    const id = parseInt(pokemonID, 10);


    loadPokemon(id);

})

async function loadPokemon(id) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)

        if (!response.ok || !speciesResponse) {
            // add something here 
            throw new Error("Pokemon does not exist")
        }
        const data = await response.json();
        const speciesData = await speciesResponse.json(); 
        
        currentPokemon = data; 
        

       
        displayPokemon(data, speciesData);
    } catch (error) {
        console.error(error)
    }

}

function displayPokemon(pokemon, pokemonSpecies) {
    const pokeName = document.getElementById("name");
    const pokeImg = document.getElementById("pokemonImg");
    const pokeAbout = document.getElementById("pokeAbout");

    pokeImg.src = `https://raw.githubusercontent.com/jnovack/pokemon-svg/refs/heads/master/svg/${pokemon.id}.svg`;


    pokeName.innerHTML = "";
    let name = pokemon.name;
    name = name[0].toUpperCase() + name.substring(1, pokemon.name.length);
    pokeName.textContent = name;

    const pokemonWeight = document.getElementById("weightStat");
    const pokemonHeight = document.getElementById("heightStat");

    pokemonHeight.textContent += ": " + pokemon.height / 10 + " Meters"
    pokemonWeight.textContent += ": " + pokemon.weight / 10 + " kg";
    
    let text = pokemonSpecies.flavor_text_entries[0].flavor_text;
    text += " " + text.split("\f");




    pokeAbout.textContent = text; 

    const statItems = document.querySelectorAll(".stat");
    const statProgress = document.querySelectorAll("progress");
    let x = 0;

    statItems.forEach(stat => {
        stat.textContent += " " + pokemon.stats[x].base_stat;
        x++;
    })

    x = 0;
    statProgress.forEach(stat => {
        stat.value = pokemon.stats[x].base_stat;
        x++
    })

}