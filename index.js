const apiKey = "e78a363e"
const baseUrl = `http://www.omdbapi.com/?apikey=${apiKey}&`

const formEl = document.getElementById('header-search')
const moviesWrapper = document.getElementById('movies-wrapper')
const moviesDefault = document.getElementById('movies-default')
const moviesNone = document.getElementById('movies-none')

let watchlist = []

import { hardCodeData as testData} from "./testData.js"

    // need:
    // Title: .Title
    // Stars: .imdbRating
    // Runtime: .Runtime
    // Genres: .Genre
    // Description: .Plot // Readmore in the figma??

formEl.addEventListener('submit', handleSearch)
moviesWrapper.addEventListener('click', handleAddToWatchlist)

async function handleSearch(e) {
    e.preventDefault()   // stop the page reloading

    const term = new FormData(e.target).get('movie-search').trim()

    const movieArray = term ? await getMovies(term) : []

    //renderMovies(testData)
    if (movieArray.length) {
        showSection("moviesWrapper")
        renderMovies(movieArray)
    } else { // the fetch worked but there were no results
        showSection('moviesNone')
    }
}

function showSection(name) {
    if (name === 'moviesWrapper') {
        moviesWrapper.classList.remove('hide')
        moviesDefault.classList.add('hide')
        moviesNone.classList.add('hide')
    } else if (name === 'moviesDefault') {
        moviesWrapper.classList.add('hide')
        moviesDefault.classList.remove('hide')
        moviesNone.classList.add('hide')
    } else if (name === 'moviesNone') {
        moviesWrapper.classList.add('hide')
        moviesDefault.classList.add('hide')
        moviesNone.classList.remove('hide')
    }

}

function handleAddToWatchlist(e) {
    const btn = e.target.closest('[data-add]')
    if (!btn) return
    addToWatchlist(btn.dataset.add)
}

function addToWatchlist(movieId) {
    console.log("Id of movie to add to watchlist: " + movieId)
    if (!watchlist.includes(movieId)) {
        watchlist.push(movieId)
    }
    console.log("watchlist: ", watchlist)
}


async function getMovies(searchTerm) {
    try {
        const getMoviesRes = await fetch(`${baseUrl}s=${searchTerm}`)
        if (!getMoviesRes.ok) throw new Error(`HTTP ${getMoviesRes.status}`)   

        let moviesId = await getMoviesRes.json()
        if (moviesId.Response === "False") {                      
            // showEmptyState()
            return []
        }

        moviesId = moviesId.Search

        let movieInfoArray = []
    
        for (let movie of moviesId) {
            movieInfoArray.push(await getMovieInfo(movie.imdbID))
        } 
    
        return movieInfoArray.filter(Boolean)
    } catch(err) {
        console.error(err)
        showErrorMessage() 
        return []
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
                        <button data-add="${movie.imdbID}">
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
}












