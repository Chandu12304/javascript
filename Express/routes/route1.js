const express = require("express");
const router = express.Router();

// Route-specific middleware functions are written ---> next() function is wriiten chain it

// a function is passed , which is called by http with adding the arguments
router.get("/route-path", (req, res) => {
    // res has few methods given by http, which helps in sending the data in different way in the network
    /*
    send → send anything (text, HTML, object).
    json → send JSON (obj).
    status → set response code.
    redirect → send user to another URL.
    sendFile / download → send files.
    render → render a template.
    end → stop response.
    */
    console.log("Hi route1's get method");
    res.end();
});

// router.get("/path",middleware1,middleware2,middleware3,(req,res)=>{}) ---> oreder of middlewares matters

module.exports = router;