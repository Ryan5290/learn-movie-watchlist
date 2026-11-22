const apiKey = "e78a363e"

const baseUrl = `http://www.omdbapi.com/?apikey=${apiKey}&`



function testApi() {

    // need:
    // Title: .Title
    // Stars: .imdbRating
    // Runtime: .Runtime
    // Genres: .Genre
    // Description: .Plot // Readmore in the figma??

    let getArray = "s=frog"

    fetch(baseUrl+getArray)
        .then(res => res.json())
        .then(data => {
            // console.log(data.Search) // gives an array of 10 movies
            // console.log(data.Response) //true if a 1+ movie was found
            // console.log(data.Search[0])
            return data.Search // pass the array down
        })
        .then(movies => {
            fetch(baseUrl+`i=${movies[0].imdbID}&plot=full`) // fetch the movie with that id to get description etc
                .then(res => res.json())
                .then (data => {
                    console.log(data)
                    console.log("Title: ", data.Title)
                    console.log("Rating: ", data.imdbRating)
                    console.log("Runtime: ", data.Runtime)
                    console.log("Genres: ", data.Genre)
                    console.log("Plot: ", data.Plot)
                    
                })
        })

}

// testApi()



async function getMovies(searchTerm) {
    const getMoviesRes = await fetch(`${baseUrl}s=${searchTerm}`)
    let moviesData = (await getMoviesRes.json()).Search

    console.log(moviesData)

    // moviesData only has the id
    // call the next function to get EVERYTHING not just the plot
    for (let movie of moviesData) {
        movie.Plot = await getDescription(movie.imdbID)
    }

    console.log(moviesData)
    console.log("Title: ", moviesData[0].Title)
    console.log("Rating: ", moviesData[0].imdbRating)
    console.log("Runtime: ", moviesData[0].Runtime)
    console.log("Genres: ", moviesData[0].Genre)
    console.log("Plot: ", moviesData[0].Plot)

    

    
}

        // .then(movies => {
        //     fetch(baseUrl+`i=${movies[0].imdbID}&plot=full`) // fetch the movie with that id to get description etc
        //         .then(res => res.json())
        //         .then (data => {
        //             console.log(data)
        //             console.log("Title: ", data.Title)
        //             console.log("Rating: ", data.imdbRating)
        //             console.log("Runtime: ", data.Runtime)
        //             console.log("Genres: ", data.Genre)
        //             console.log("Plot: ", data.Plot)
                        
        //         })
        // })

// NOT GETDES should be getInfo for all info using the id
// so returns the full object
async function getDescription(movieId) {
    const res = await fetch(baseUrl+`i=${movieId}&plot=full`)
    const plot = (await res.json()).Plot

    return plot
}

getMovies("frog")

// testApi()