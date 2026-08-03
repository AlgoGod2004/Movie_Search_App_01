const movieinput = document.getElementById("input");
const btn = document.getElementById("search");
const movieresults = document.getElementById("results");



btn.addEventListener("click", function () {

    let value = movieinput.value;

    let url = `https://www.omdbapi.com/?apikey=33fc1664&t=${value}`;

    const result = fetch(url).then(function (response) {
        return response.json();
    }).then(function (data) {
if(data.Response === "False"){
    movieresults.innerHTML = "Movie not found";
    return;
}
 let card = document.createElement("div");
let title = document.createElement("h2");
let year = document.createElement("p");
let genre = document.createElement("p");
let runtime = document.createElement("p");
let plot = document.createElement("p");
let poster = document.createElement("img");
card.classList.add("card");
title.textContent=data.Title;
poster.src=data.Poster;
year.textContent = data.Year;
genre.textContent = data.Genre;
runtime.textContent = data.Runtime;
plot.textContent = data.Plot;

card.appendChild(title);
card.appendChild(year);
card.appendChild(genre);
card.appendChild(runtime);
card.appendChild(plot);
card.appendChild(poster);

movieresults.appendChild(card);

        console.log(data);

    });


    movieinput.value = "";
});




