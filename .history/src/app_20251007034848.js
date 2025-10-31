const express=require('express');
const path=require('path');
const app = express();
const hbs = require("hbs"); 
require("./db/conn") //⬇️connects Express with MongoDB.
const PORT = process.env.PORT || 4000;//→ defines port (4000 if not given by environment).
app.use(express.urlencoded({ extended: true }));//→→converts the raw form data into a JavaScript object & → Handles form data (HTML form submissions).
app.use(express.json());
const neo = require("./models/register"); 


//  Static  &  Hbs   PATH
const static_path=path.join(__dirname,"../public");
app.use(express.static(static_path));
const views_path=path.join(__dirname,"../template/views");
app.set("view engine","hbs");
app.set('views',views_path);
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
});



// ✅ Route to open the register form
app.get("/register", (req, res) => {
  res.render("register");   // make sure register.hbs exists inside /template/views
});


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
    new neo({firstname,lastname,gender,age,phone,email,password,confirmpassword,});

    // Save to  D B
    await registerEmployee.save();
    // res.redirect('/user');

    const users = await neo.find({});
    res.render('register', { users });

  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).send("❌ Error: " + err.message);
  }
});



app.get('/login',(req,res)=>{
   res.render('login');
});
app.post('/login1', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validate input
    if (!email || !password) {
      return res.render("login", { error: "Please fill in all fields." });
    }
    // Check if user exists
    const user = await neo.findOne({ email: email });
    if (!user) {
      return res.render("login", { error: "Invalid email or password." });
    }
    // Compare passwords (if stored in plain text — not recommended)
    if (user.password !== password) {
      return res.render("login", { error: "Incorrect password." });
    }
    // If everything is fine
    console.log("Login successful for:", user.email);
    res.render("index", { user });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).render("login", { error: "Server error. Please try again." });
  }
});
// app.post("/login1", async (req, res) => {
//     try {
//     if (!email || !password) {
//       return res.render("login", { error: "Please fill in all fields." });
//     }
//         const user = await neo.findOne({ email:email });
//         console.log("User found:", user);

//         res.render("index");
//         console.log("Login successful for:", user.email);
//     } catch (error) {
//         console.error("Login error:", error);
//         res.status(500).render("login", { error: "Server error" });
//     }
// });
 




//  Search 

// Search


app.get("/search", (req, res) => {
  res.render("/search");
});
app.post("/search", async (req, res) => {
    const query = req.query.name; 
    let user = [];
    user = await neo.find({ 
       $text: { $search: searchQuery }
    });
});


//  Update Table
app.get('/update', async (req, res) => {
    const userId = req.query.tt;                 //       tt
    const user = await neo.findById(userId);
    res.render('update', { user });
});
app.post('/update', async (req, res) => {
    const { id, firstname, lastname } = req.body;
    try {
      await neo.findByIdAndUpdate(id, {
       firstname,lastname
      });
     res.send("User updated successfully.");
    } catch (err) {
       res.status(500).send("Error updating user");
    }
});


// Delete Table
app.get('/delete', async (req, res) => {
  const id = req.query.dl;
  const deletedDoc = await neo.findByIdAndDelete(id);
  res.redirect('/'); // or wherever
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





