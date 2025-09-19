//try => vas a intentar
// catch => si hay un error


const listaPokemos = document.getElementById("listaPokemon");
const botonesHeader = document.querySelectorAll(".bnt-header");
let url = "https://pokeapi.co/api/v2/pokemon/";

for (let i = 1; i <= 151; i++) {
  fetch(url + "/" + i)
    .then((response) => response.json())
    .then((data) => mostrarPokemon(data));
}
function mostrarPokemon(poke) {
  let tipos = poke.types.map(
    (type) => `<p class=" ${type.type.name} tipo">${type.type.name} </p>`
  );

  tipos = tipos.join("");
  console.log(tipos);

  let pokeId = poke.id.toString();
  if (pokeId.length === 1) {
    pokeId = `00${pokeId}`;
  } else if (pokeId.length === 2) {
    pokeId = `0${pokeId}`;
  }

  const div = document.createElement("div");
  div.classList.add("pokemon");
  div.innerHTML = `
    <div class="pokemon">
                    <p class="pokemon-id-back">#${pokeId}</p>
                    <div class="pokemon-img">
                        <img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}">
                    </div>
                    <div class="pokemon-info">
                     <div class="nombre-contenedor">
                        <p class="pokemon-id">#${pokeId}</p>
                        <h2 class="pokemon-name">${poke.name}</h2>
                     </div>
                     <div class="pokemon-types">
                     ${tipos}
                        
                     </div>
                     <div class="pokemon-stats">
                        <p class="stat">${poke.height}m</p>
                        <p class="stat">${poke.weight}kg</p>

                     </div>

                    </div>

                </div>
                
`;
  listaPokemos.append(div);
}

botonesHeader.forEach ((boton) =>
  boton.addEventListener("click", (e) => {
   const botonId = e.currentTarget.id;

    
    listaPokemos.innerHTML = "";

    for (let i = 1; i <= 151; i++) {
      fetch(url + "/" + i)
        .then((response) => response.json())
        .then(data => {

            if(botonId === "ver todos"){
                mostrarPokemon(data);
            }
       
           else {
            const tipos = data.types.map((type) => type.type.name);
          
         

            if (tipos.some(tipo => tipo.includes(botonId))) {
              mostrarPokemon(data);
            }
          }
        });
    }
  })
);  