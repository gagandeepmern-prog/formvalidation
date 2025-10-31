const express=require("express");
const path=require('path');
const app = express();
const hbs = require("hbs"); 
require("./db/conn") //⬇️connects Express with MongoDB.
const PORT = process.env.PORT || 4000;//→ defines port (4000 if not given by environment).
app.use(express.urlencoded({ extended: true }));//→→converts the raw form data into a JavaScript object & → Handles form data (HTML form submissions).
app.use(express.json());
const neodata1 = require("./models/register"); 
// const bcrypt = require("bcryptjs");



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







// Show form + table
app.get('/register', async (req, res) => {
    try {
        const users = await neodata1.find(); // get all users
        res.render('register', { users });
    } catch (error) {
        res.send(error.message);
    }
});

// Handle form submit
app.post('/register', async (req, res) => {
    try {
        const { firstname, email, password } = req.body;
        const newUser = new neodata1({ firstname, email, password });
        await newUser.save();
        res.redirect('/register'); // reload page to show new user
    } catch (error) {
        res.send(error.message);
    }
});








app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = new User({ name, email, password });
        await newUser.save();
        res.send('User registered successfully!');
    } catch (error) {
        res.status(400).send(error.message);
    }
})



// app.post("/register", async (req, res) => {
//     try {
//         const { firstname, lastname, email, gender, phone, age, password, confirmpassword } = req.body;

//         // Hash passwords
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const hashedConfirm = await bcrypt.hash(confirmpassword, 10);


//         const newUser = new neodata1({
//             firstname,
//             lastname,
//             email,
//             gender,
//             phone,
//             age,
//             password: hashedPassword,
//             confirmpassword: hashedConfirm
//         });

//         await newUser.save();
//         res.render("register", { success: "Registration successful" });

//     } catch (err) {
//         console.error(err);
//         res.status(500).render("register", { error: "Server error" });
//     }
// });

app.post("/register", async (req, res) => {
  try {
    const { firstname, lastname, gender, age, phone, email, password, confirmpassword } = req.body;

    // Password match check
    if (password !== confirmpassword) {
      return res.status(400).send("❌ Passwords do not match");
    }

    // Create new user document
    const registerEmployee =              
    new neodata1({firstname,lastname,gender,age,phone,email,password,confirmpassword,});

    // Save to DB
    await registerEmployee.save();

    // Success response
    res.status(201).render("login")
  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).send("❌ Error: " + err.message);
  }
});



app.post("/login1", async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("Request body:", req.body);

        const user = await neodata1.findOne({ email:email });
        console.log("User found:", user);

        res.render("index");
        console.log("Login successful for:", user.email);

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).render("login", { error: "Server error" });
    }
});
 




// Delete User      Delete User     Delete User   Delete User
app.post('/delete/:id', async (req, res) => {
  try {
    await Neodata1.findByIdAndDelete(req.params.id);
    res.redirect('/register');
  } catch (err) {
    res.send(err.message);
  }
});

// Update User - render update form
app.get('/update/:id', async (req, res) => {
  try {
    const user = await Neodata1.findById(req.params.id);
    res.render('update', { user });
  } catch (err) {
    res.send(err.message);
  }
});

// Handle Update POST
app.post('/update/:id', async (req, res) => {
  try {
    const { firstname, lastname, email, age } = req.body;
    await neodata1eodata1.findByIdAndUpdate(req.params.id, { firstname, lastname, email, age });
    res.redirect('/register');
  } catch (err) {
    res.send(err.message);
  }
});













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





