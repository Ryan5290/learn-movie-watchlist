const apiKey = "e78a363e"
const baseUrl = `http://www.omdbapi.com/?apikey=${apiKey}&`

const formEl = document.getElementById('header-search')

import { hardCodeData } from "./testData.js"

    // need:
    // Title: .Title
    // Stars: .imdbRating
    // Runtime: .Runtime
    // Genres: .Genre
    // Description: .Plot // Readmore in the figma??

formEl.addEventListener('submit', handleSearch)

async function handleSearch(e) {
    e.preventDefault()   // stop the page reloading

    const term = new FormData(e.target).get('movie-search').trim()

    const movieArray = term ? await getMovies(term) : []

    if (movieArray.length) renderMovies(movieArray)
}

    


async function getMovies(searchTerm) {
    try {
        const getMoviesRes = await fetch(`${baseUrl}s=${searchTerm}`)
        if (!getMoviesRes.ok) throw new Error(`HTTP ${res.status}`)   

        const moviesId = (await getMoviesRes.json()).Search
        if (moviesId.Response === "False") {                      
            // showEmptyState()
            return
        }

        let movieInfoArray = []
    
        for (let movie of moviesId) {
            movieInfoArray.push(await getMovieInfo(movie.imdbID))
        } 
    
        return movieInfoArray
    } catch(err) {
        console.error(err)
        showErrorMessage() 
    }

}

async function getMovieInfo(movieId) {
    try {
        const res = await fetch(baseUrl+`i=${movieId}&plot=full`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)   

        const data = await res.json()
        if (data.Response === "False") {                      
            // showEmptyState() for just this movie (?)
            // success returns obj so return a "false" obj here?
            return
        }
        return data
    } catch (err) {
        console.error(err)
        showErrorMessage() 
    }
}

async function renderMovies(movieArray) {
    console.log(movieArray)

    // add in a function that hides 2 when 1 is unhidden
    // make these globals
    const moviesWrapper = document.getElementById('movies-wrapper')
    const moviesDefault = document.getElementById('movies-default')
    const moviesNone = document.getElementById('movies-none')

    moviesDefault.classList.toggle('hide')
    moviesWrapper.classList.toggle('hide')

    let htmlString = ""

    for (let movie of movieArray) {
        htmlString += `
            <div class="movie-card">
                <img 
                    src="${movie.Poster}" 
                    alt="Poster for the movie ${movie.Title}">
                <div class="text-wrapper">
                    <div class="title-wrapper">
                        <h2>${movie.Title}</h2>
                        <p>⭐ ${movie.imdbRating}</p>
                    </div>
                    <div class="info-wrapper">
                        <p>${movie.Runtime}</p>
                        <p>${movie.Genre}</p>
                        <button>
                            <img src="./images/plus-icon.svg" alt="">
                            Watchlist
                        </button>
                    </div>
                    <p>${movie.Plot}</p>
                </div>
            </div>
            <hr class="movie-end-hr">
        `
    }

    moviesWrapper.innerHTML = htmlString

    

    // hardcode tests
    // console.log("Title: ", hardCodeData[0].Title)
    // console.log("Rating: ", hardCodeData[0].imdbRating)
    // console.log("Runtime: ", hardCodeData[0].Runtime)
    // console.log("Genres: ", hardCodeData[0].Genre)
    // console.log("Plot: ", hardCodeData[0].Plot)
    // console.log("Poster: ", hardCodeData[0].Poster)


    
}










