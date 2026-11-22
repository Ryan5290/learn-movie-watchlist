const apiKey = ""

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

testApi()