// =============================
// Imports
// =============================

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");


// =============================
// Load Environment Variables
// =============================

dotenv.config();


// =============================
// App Initialize
// =============================

const app = express();




// =============================
// Middleware
// =============================

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));




// =============================
// MongoDB Connection
// =============================

mongoose.connect(process.env.MONGO_URI)

.then(()=>{

    console.log("MongoDB Connected Successfully");

})

.catch((error)=>{

    console.log(
        "Database Connection Failed:",
        error.message
    );

});





// =============================
// Routes
// =============================

const authRoutes = require("./routes/authRoutes");

const productRoutes = require("./routes/productRoutes");

const orderRoutes = require("./routes/orderRoutes");




// Authentication Routes

app.use(
    "/api/auth",
    authRoutes
);



// Product Routes

app.use(
    "/api/products",
    productRoutes
);



// Order Routes

app.use(
    "/api/orders",
    orderRoutes
);







// =============================
// Frontend Static Files
// =============================

app.use(
    express.static(
        path.join(__dirname,"public")
    )
);







// =============================
// Home Page
// =============================

app.get("/",(req,res)=>{


    res.sendFile(

        path.join(
            __dirname,
            "public",
            "index.html"
        )

    );


});







// =============================
// Error Handler
// =============================

app.use((req,res)=>{


    res.status(404).json({

        message:"Route Not Found"

    });


});







// =============================
// Server Start
// =============================

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{


    console.log(
        `Server Running on Port ${PORT}`
    );


});