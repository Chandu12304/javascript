// npm i express => install the express framework module built on http module
// from express package express() function is imported
const express=require("express");

// app object is returned by the express() fnal call
const app=express();

// middlewares (preprocessors for a req before the response is generated)
// Global middleware use => these middleware runs for every route req
app.use(/*middleware fn*/ );

// routes (for achieving modularity routes are handled in seperate files)
// import routes from the respective files
const route1=require("./routes/route1")
app.use("/",route1);

// server is made to listen for the requests from the port no.
app.listen(3000,()=>{
    console.log("Server is listening in a port...");
})