const express=require("express");
const path=require('path');
const app=express();
const hbs = require("hbs"); 
require("./db/conn") //⬇️connects Express with MongoDB.
const PORT = process.env.PORT || 4000;//→ defines port (4000 if not given by environment).
app.use(express.urlencoded({ extended: true }));//→→converts the raw form data into a JavaScript object & → Handles form data (HTML form submissions).
app.use(express.json());
// const Uservar = require("./models/register");
const neodata1 = require("./models/register"); 
const bcrypt = require("bcryptjs");


//1️⃣1️⃣1️⃣1️⃣ → imports schema/model.
// const { register } = require("module");
//👉👉This is the bridge → Express can now talk to MongoDB through User.


//  Static Path
const static_path=path.join(__dirname,"../public");
app.use(express.static(static_path));
// When you use this line, Express automatically 
// ..makes all files inside the given folder (static_path) available to the browser.


//  Hbs Path
app.set("view engine","hbs");
const views_path=path.join(__dirname,"../template/views");
app.set('views',views_path);


// Register partials
hbs.registerPartials(path.join(__dirname, "../template/views/partials"));// 1️⃣1️⃣1️⃣1️⃣


// Route
app.get('/',(req,res)=>{
    res.render("index", {
    title: "Registration Form",
    message: "Hello from HBS!",
    location: "= North Delhi"
  });
});

app.get('/about',(req,res)=>{
  res.render("about");
})

// ✅ Route to open the register form
app.get("/register", (req, res) => {
  res.render("register");   // make sure register.hbs exists inside /template/views
});

app.get('/contact',(req,res)=>{
   res.render('contact');
})

app.get('/login',(req,res)=>{
   res.render('login');
})


// ✅ Route to handle form submission (POST)
app.post("/register", async (req, res) => {
  try 
  {
        const password=req.body.password;
        const cpassword=req.body.confirmpassword;
        if(password===cpassword)
      {
        const registerEmployee=new Uservar({//    1️⃣1️⃣1️⃣1️⃣
         // firstname (on the left of :) is the object key/property name
          firstname : req.body.firstname,
          lastname : req.body.lastname,
          gender :req.body.gender,
          age:req.body.age,
          phone:req.body.phone,
          email:req.body.email,
          password:req.body.password,
          confirmpassword:req.body.confirmpassword
        });

        const  registered=await registerEmployee.save();//   1️⃣1️⃣1️⃣1️⃣
        res.status(201).render("index");
      }
        else{
          res.send("passowrd not match");
        }
  } catch (err) {
    res.send("❌ Error: " + err);
  }
});
    // const userData = new User(req.body);  // req.body has form data
    // await userData.save();
    // res.send("✅ User registered successfully!");
//     // const User = require("./models/user");


// app.post("/login", async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         console.log(`Email: ${email}, Password: ${password}`);

//         const user = await neodata1.findOne({ email: email });

//         if (!user) {
//             return res.status(400).send("Invalid email or password");
//         }

//         // If using hashed password
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             return res.status(400).send("Invalid email or password");
//         }

//         // Send only necessary user info
//         res.send({ email: user.email, name: user.name });

//         console.log("Login successful for:", user.email);

//     } catch (error) {
//         console.error(error);
//         res.status(500).send("Server error");
//     }
// });


app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("Request body:", req.body);

        const user = await neodata1.findOne({ email });
        console.log("User found:", user);

        if (!user) {
            return res.status(400).render("login", { error: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        console.log("Password match:", isMatch);

        if (!isMatch) {
            return res.status(400).render("login", { error: "Invalid email or password" });
        }

        res.render("login", { success: `Welcome, ${user.name}` });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).render("login", { error: "Server error" });
    }
});







app.get("/save", async (req, res) => {
  try {
    const newUser = new User({
      name: "Test User",
      email: "test@example.com",
      password: "12345"
    });
    await newUser.save();
    res.send("✅ User inserted successfully!");
  } catch (err) {
    res.send("❌ Error: " + err);
  }
});


// Server Host
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
});



// 🔹🔹🔹 Summary of Connection Flow 🔹🔹🔹
//  🔹🔹🔹 Summary of Connection Flow 🔹🔹🔹
//   🔹🔹🔹 Summary of Connection Flow 🔹🔹🔹


// app.js → require("./db/conn")
// ⬇️ connects Express with MongoDB.

// app.js → require("./models/register")
// ⬇️ imports Schema & Model.

// app.post("/register") → new User({...})
// ⬇️ builds document according to Schema.

// .save()
// ⬇️ inserts data into MongoDB collection registers.





