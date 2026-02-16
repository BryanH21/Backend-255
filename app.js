// setup.. this is similar to when we use our default tags in html
const express = require("express")
// activate or tell this app variable to be an express server 
const app = express()
const router = express.Router()

//start the web server.. app.listen(port number, function)
app.listen(3000, function(){
    console.log("listening on port 3000")
})

//making api using routes
// Routes are used to handle browser requests. They look like URLs.
//The difference is that when a browser requests a route, it is dynamically handled by using a function.

// GET or a regular request when someone goes to http://localhost:3000/hello , when using a function on a route 
// we almost always have a parameter of handle or response and request.


