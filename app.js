// setup.. this is similar to when we use our default tags in html
const express = require("express")
//We have to use cors in order to host front end and backend on the same device 
var cors = require('cors')
// activate or tell this app variable to be an express server 
const app = express()
app.use(cors())
const router = express.Router()


//start the web server.. app.listen(port number, function)

//making api using routes
// Routes are used to handle browser requests. They look like URLs.
//The difference is that when a browser requests a route, it is dynamically handled by using a function.

// GET or a regular request when someone goes to http://localhost:3000/hello , when using a function on a route 
// we almost always have a parameter of handle or response and request.


router.get("/song", function(get,res){
    const songs = [
    {
        title: "Uptown Funk",
        artist: "Bruno Mars",
        popularity: 10,
        releaseDate: new Date(2011,10,23),
        genre: ["funk","boogie"]
    },
    {
        title: "We Found Love",
        artist: "Rihanna",
        popularity: 10,
        releaseDate: new Date(2011, 9, 22),
        genre: ["electro house"]
    }
];

    res.json(songs)    
})

//all requests that usually use an api start with /api so the url would be localhost:3000/api/songs
app.use("/api", router)
app.listen(3000)