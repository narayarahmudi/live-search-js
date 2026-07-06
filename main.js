const url = "https://pokeapi.co/api/v2/pokemon?limit=1000";
const searchInput = document.getElementById("search_input")
const resultContainer = document.getElementById("result_container")

let allPokemon = [] 

const renderPokemon = (pokemon) => {
    resultContainer.innerHTML = ``
    
    const ul = document.createElement("ul");
    pokemon.forEach((pokeman) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        
        a.href = "#";
        a.innerText = pokeman;
        
        ul.appendChild(li);
        li.appendChild(a);
    });
    resultContainer.appendChild(ul);
}

const fetchPokemon = async () => {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("Failed to fetch resource")
        }
        
        const data = await response.json()
        
        allPokemon = data.results.map(pokemon => pokemon.name) 
        
        renderPokemon(allPokemon)
    }
    catch(error) {
        console.error(error)
    }
}

searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase()
    
    const filteredPokemon = allPokemon.filter(pokemon => pokemon.toLowerCase().includes(query) )
        
    renderPokemon(query ? filteredPokemon : allPokemon)
})

// LOAD
fetchPokemon()