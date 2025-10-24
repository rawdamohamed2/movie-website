const navlink = document.querySelector("nav-link");
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.getElementById("navbar");
const moviecards = document.getElementById("movies-container");
const comingcards = document.getElementById("coming-container");

window.addEventListener('scroll', () => {
    navbar.classList.toggle("shadow" , window.scrollY > 0);
});

// function to get the movies data 
async function getMovies() {
  try {
    const response = await fetch('Data/moviesData.json');
    const data = await response.json();
    const movies = data.movies; 
    const comingSoon = data.comingSoon;
    displaycomingsoon(comingSoon);
    displaymovies(movies);
  } catch (error) {
    console.error(error);
  }
}
getMovies();

// dispaly the movies data 
function displaymovies(data){
    let box = '';
    for(let i = 0 ; i < data.length ; i++){
        box += `
        <div class="card bg-transparent border-0">
            <img src=${data[i].image} class="card-img-top img-fluid rounded-0 w-100 object-fit-cover" alt="...">
            <div class="card-body text-start py-md-1 py-4 px-0">
              <h5 class="card-title fw-medium font-sm text-main p-0 mx-0 mt-1">${data[i].title}</h5>
              <p class="card-text font-sm text-white p-0 m-0">${data[i].duration} | ${data[i].category}</p>
            </div>
        </div>
        `;
    }
    moviecards.innerHTML = box;
}
// dispaly the comingsoon movies data 
function displaycomingsoon(data){
  let box = '';
  for(let i = 0 ; i < data.length ; i++){
      box += `
      <div class="card bg-transparent border-0">
          <img src=${data[i].image} class="card-img-top img-fluid rounded-0 w-100 object-fit-cover" alt="...">
          <div class="card-body text-start py-md-1 py-4 px-0">
            <h5 class="card-title fw-medium font-sm text-main p-0 mx-0 mt-1">${data[i].title}</h5>
            <p class="card-text font-sm text-white p-0 m-0">${data[i].duration} | ${data[i].category}</p>
          </div>
      </div>
      `;
  }
  comingcards.innerHTML = box;
}
