// fetch: Function use for making HTTP requests to fetch resources.
//        (JSON style data, images, files)
//        Simplifies asynchronous data fetching in Javascript and
//        used for interacting with APIs to retrieve and send
//        data asynchronously over the web.
//
//        fetch(url,{options})

// Response Object
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => console.log(response))
  .catch((err) => console.error(err));

// .json()
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

// Avoiding json parsing error(spongebob not a pokemon)
fetch("https://pokeapi.co/api/v2/pokemon/spongebob")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not fetch the resource");
    }
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

// async/await

// async function fetchData() {
//   try {
//     const response = await fetch("https://pokeapi.co/api/v2/pokemon/squirtle");
//     if (!response.ok) {
//       throw new Error("Could not fetch the resource");
//     }
//     const data = await response.json();
//     console.log(data);
//   } catch (err) {
//     console.log(err);
//   }
// }
// fetchData();

// display pokemon sprite.

const input = document.getElementById("pokemonName");
const img = document.getElementById("pokemonSprite");

async function fetchData() {
  try {
    const name = input.value.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (!response.ok) {
      throw new Error("Enter the name of an actual pokemon");
    }
    const data = await response.json();

    const pokemonSprite = data.sprites.front_default;

    img.src = pokemonSprite;
    img.style.display = "block";
  } catch (err) {
    console.error(err);
  }
}
