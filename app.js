const express = require("express");

if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();

    const dns = require("dns");
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const app = express();

app.set("trust proxy", 1);

const compression = require("compression");






  app.use(compression());
  const mongoose = require("mongoose");

  const path = require("path");
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "views"));
  app.use(express.urlencoded({ extended: true }));
  const methodOverride = require("method-override");
  app.use(methodOverride("_method"));
  const ejsMate = require("ejs-mate");
  app.engine("ejs", ejsMate);
  app.use(express.static(path.join(__dirname, "/public")));
  const { globalLimiter } = require("./utils/rateLimiter");
  app.use(globalLimiter);

const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require('connect-mongo');

const flash = require("connect-flash");
const passport = require("passport");
const User = require("./Models/users.js");
const LocalStrategy = require("passport-local");


   const store = MongoStore.create({
  mongoUrl: process.env.ATLAS_URL,
  crypto :{
  secret : process.env.SECRET,

  },
  touchAfter: 24 * 3600 , // 1 day in seconds
   })
store.on("error", (err) => {
console.log("error in session store",err);

})




const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    }
};

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate())); // Use the LocalStrategy for authentication
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());






app.use((req,res,next) => {

res.locals.success = req.flash("success");
res.locals.error = req.flash("error");
res.locals.currentUser = req.user; // Set the current user in locals for use in views
next();
});









 const listingsRouter = require("./routes/listings.js");
 app.use("/listings", listingsRouter); //all request start with "/listings" will be handled by listingsRouter
const reviewsRouter = require("./routes/reviews.js");

app.use("/listings/:id/reviews", reviewsRouter);

const usersRouter = require("./routes/users.js");
const { Console } = require('console');
app.use("/users", usersRouter);


const dbUrl = process.env.ATLAS_URL;


async function startServer() {
    try {
        await mongoose.connect(process.env.ATLAS_URL);

        console.log("MongoDB connected successfully");
        console.log("Connected Database:", mongoose.connection.name);

        const PORT = process.env.PORT || 8080;

        const server = app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

        server.on("error", (err) => {
            console.error("HTTP SERVER ERROR:", err);
        });

    } catch (err) {
        console.error("Server startup failed:", err);
        process.exit(1);
    }
}


//   main()
// .then(() => {
//   console.log("MongoDb(webservices) connection successful Rishi Raj Chandra ");
// })
// .catch((err) => console.log (err));





// async function main(){

//   await mongoose.connect(dbUrl);


// }


// async function startServer() {
//     try {
//         await mongoose.connect(process.env.ATLAS_URL);

//         console.log("MongoDB connected successfully");

//         app.listen(8080, () => {
//             console.log("Server is running on port 8080");
//         });

//     } catch (err) {
//         console.error("Server startup failed:", err);
//         process.exit(1);
//     }
// }

// startServer();

// mongoose.connect(process.env.ATLAS_URL)
//     .then(() => {
//         const dbName = mongoose.connection.name;

//         console.log("Connected Database:", dbName);

//         if (dbName !== "stayfinder_benchmark") {
//             console.error("Wrong database! Stopping benchmark.");
//             process.exit(1);
//         }

//         console.log("Benchmark database verified.");
//     })
//     .catch((err) => {
//         console.error("MongoDB connection failed:", err);
//         process.exit(1);
//     });


// app.get("/listeningss", async (req, res) => {
//   const createListing = new Listing({
//     title: "The palace",
//     description: "This is a beautiful palace",
//     price: 500000,
//     location: "New York",
//     images: "",
//     country: "USA"
//   });




//   await createListing.save();
//   console.log("Listing created successfully");
//   res.send(createListing);



// });




// app.get("/listings/:id", async (req, res) => {
//   console.log("Fetching listing by ID...");
// let id = req.params.id;

// let show = await Listing.findById(id);
// console.log(show);
// res.render("listings/show.ejs", { show });

// });//p


























// app.all("*",(req,res,next) =>{

// next(new ExpressError("Page not found",404));

// });




app.get("/", (req, res) => {
  res.redirect("/listings"); // ✅ sends users to /listings
});








app.use((err,req,res,next) =>{
  let {message ="Not valid",statusCode = 400} = err;
//  res.status(statusCode).send(message);
// console.log("my errr"+err);
 res.render("error.ejs",{err});
});




startServer();

  // app.listen(8080, () => {
  //   console.log("Server is running on port 8080");
  // });