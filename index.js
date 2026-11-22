const apiKey = "e78a363e"

const baseUrl = `http://www.omdbapi.com/?apikey=${apiKey}&`

    // need:
    // Title: .Title
    // Stars: .imdbRating
    // Runtime: .Runtime
    // Genres: .Genre
    // Description: .Plot // Readmore in the figma??

    
async function main() {
    let searchTerm = "frog"
    const movieList = await getMovies(searchTerm)

    console.log("Title: ", movieList[0].Title)
    console.log("Rating: ", movieList[0].imdbRating)
    console.log("Runtime: ", movieList[0].Runtime)
    console.log("Genres: ", movieList[0].Genre)
    console.log("Plot: ", movieList[0].Plot)
}

async function getMovies(searchTerm) {
    const getMoviesRes = await fetch(`${baseUrl}s=${searchTerm}`)
    const moviesId = (await getMoviesRes.json()).Search

    let movieInfoArray = []

    for (let movie of moviesId) {
        movieInfoArray.push(await getMovieInfo(movie.imdbID))
    }

    return movieInfoArray
}

async function getMovieInfo(movieId) {
    const res = await fetch(baseUrl+`i=${movieId}&plot=full`)
    const data = await res.json()
    return data
}

// next is catching errors, remember the initial fetch has a response (or something)
// that is true or false

main()









