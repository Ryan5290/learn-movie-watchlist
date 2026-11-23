const apiKey = "e78a363e"

const baseUrl = `http://www.omdbapi.com/?apikey=${apiKey}&`

const hardCodeData = [
    {
        "Title":  "The Princess and the Frog",
        "imdbRating":  "7.2",
        "Runtime":  "97 min",
        "Genre":  "Animation, Adventure, Comedy",
        "Plot":  `A modern day retelling of the classic story The Frog Prince with arrogant, 
            carefree Prince Naveen and hardworking waitress and aspiring chef Tiana. Prince 
            Naveen is transformed into a frog by a conniving voodoo magician, and Tiana 
            follows suit upon kissing the amphibian royalty. With the help of a trumpet-playing 
            alligator, a Cajun firefly, and an old blind lady who lives in a boat in a tree, 
            Naveen and Tiana must race to break the spell and fulfill their dreams.`,
        "Poster":  "https://m.media-amazon.com/images/M/MV5BOTE3YTExYTEtOTUxZC00OTM0LWJmYmItMDk5YjczNmIwNzA2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
        "Title":  "The Princess and the Frog",
        "imdbRating":  "7.2",
        "Runtime":  "97 min",
        "Genre":  "Animation, Adventure, Comedy",
        "Plot":  `A modern day retelling of the classic story The Frog Prince with arrogant, 
            carefree Prince Naveen and hardworking waitress and aspiring chef Tiana. Prince 
            Naveen is transformed into a frog by a conniving voodoo magician, and Tiana 
            follows suit upon kissing the amphibian royalty. With the help of a trumpet-playing 
            alligator, a Cajun firefly, and an old blind lady who lives in a boat in a tree, 
            Naveen and Tiana must race to break the spell and fulfill their dreams.`,
        "Poster":  "https://m.media-amazon.com/images/M/MV5BOTE3YTExYTEtOTUxZC00OTM0LWJmYmItMDk5YjczNmIwNzA2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    },
    {
        "Title":  "The Princess and the Frog",
        "imdbRating":  "7.2",
        "Runtime":  "97 min",
        "Genre":  "Animation, Adventure, Comedy",
        "Plot":  `A modern day retelling of the classic story The Frog Prince with arrogant, 
            carefree Prince Naveen and hardworking waitress and aspiring chef Tiana. Prince 
            Naveen is transformed into a frog by a conniving voodoo magician, and Tiana 
            follows suit upon kissing the amphibian royalty. With the help of a trumpet-playing 
            alligator, a Cajun firefly, and an old blind lady who lives in a boat in a tree, 
            Naveen and Tiana must race to break the spell and fulfill their dreams.`,
        "Poster":  "https://m.media-amazon.com/images/M/MV5BOTE3YTExYTEtOTUxZC00OTM0LWJmYmItMDk5YjczNmIwNzA2XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg"
    }
]

    // need:
    // Title: .Title
    // Stars: .imdbRating
    // Runtime: .Runtime
    // Genres: .Genre
    // Description: .Plot // Readmore in the figma??

    
async function main() {
    // let searchTerm = "frog"
    // const movieList = await getMovies(searchTerm)

    // console.log(movieList)


    // hardcode tests
    // console.log("Title: ", hardCodeData[0].Title)
    // console.log("Rating: ", hardCodeData[0].imdbRating)
    // console.log("Runtime: ", hardCodeData[0].Runtime)
    // console.log("Genres: ", hardCodeData[0].Genre)
    // console.log("Plot: ", hardCodeData[0].Plot)
    // console.log("Poster: ", hardCodeData[0].Poster)
    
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

// next is catching errors, remember the initial fetch has a response (or something)
// that is true or false

main()









