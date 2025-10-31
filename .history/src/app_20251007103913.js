const express=require('express');
const path=require('path');
const app = express();
const hbs = require("hbs"); 
require("./db/conn") //⬇️connects Express with MongoDB.
const PORT = process.env.PORT || 4000;//→ defines port (4000 if not given by environment).
app.use(express.urlencoded({ extended: true }));//→→converts the raw form data into a JavaScript object & → Handles form data (HTML form submissions).
app.use(express.json());
const neo = require("./models/register"); 


// 🧩 Static &  Hbs  PATH
const static_path=path.join(__dirname,"../public");
app.use(express.static(static_path));
const views_path=path.join(__dirname,"../template/views");
app.set("view engine","hbs");
app.set('views',views_path);
hbs.registerPartials(path.join(__dirname, "../template/views/partials"));// 1️⃣1️⃣1️⃣1️⃣


// 🧩 Route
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



// 🧩  Register Page  🧩
app.get("/register", (req, res) => {
  res.render("register");   // make sure register.hbs exists inside /template/views
});
app.post("/register", async (req, res) => { // aSync- allows your code to perform long-running tasks
  try {
    const { firstname, lastname, gender, age, phone, email, password, confirmpassword } = req.body;
    //  ES6 object destructuring syntax  -  Instead of ->  const firstname = req.body.firstname;
    
    if (password !== confirmpassword) {
      return res.status(400).send("❌ Passwords do not match");
    }

    // Create new user document
    const registerEmployee =              
    new neo({firstname,lastname,gender,age,phone,email,password,confirmpassword,});

    // Save to  D B
    await registerEmployee.save();
    // res.redirect('/user');

    const users = await neo.find({});// These line used to fetch data from MongoDB and send it to an HBS
    res.render('register', { users });
  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).send("❌ Error: " + err.message);
  }
});


// 🧩  Login  Page  🧩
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


// 🧩  Search  Page  🧩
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


//  🧩 Update Table  🧩
app.get('/update', async (req, res) => {
    const userId = req.query.tt;                 //       tt
    const user = await neo.findById(userId);
    res.render('update', { user });
});
app.post('/update', async (req, res) => {
    const { id, firstname, lastname } = req.body;
    try {  //  we have to use ID for update 
      await neo.findByIdAndUpdate(id, { //id – The UNIQUE identifier (_id) of the document you want to update.
       firstname,lastname //The object contains the fields to update. Using shorthand { firstname, lastname } is equivalent to { firstname: firstname,
      });// If Dont Use Id -> is required for this method &Mongoose does not know which _id document to update.
     res.send("User updated successfully.");
    } catch (err) {
       res.status(500).send("Error updating user");
    }
});

//  🧩  Delete Table  🧩
app.get('/delete', async (req, res) => {
  const id = req.query.dl;
  const deletedDoc = await neo.findByIdAndDelete(id);
  res.redirect('/'); // or wherever
});
//  C R U D    C R U D    C R U D    C R U D    C R U D    C R U D    C R U D  
//  C R U D    C R U D    C R U D    C R U D    C R U D    C R U D    C R U D  
// 1️⃣CREATE1️⃣
// new Model().save()
// Model.create(doc)
// 2️⃣ READ 2️⃣
// Model.find(filter)
// Model.findOne(filter)
// Model.findById(id)
// Model.find().sort()
// Model.find().limit(n)
// Model.find().skip(n)
// 3️⃣ UPDATE 3️⃣
// Model.updateOne(filter, data)
// Model.updateMany(filter, data)
// Model.findOneAndUpdate(filter,data,option)
// Model.findByIdAndUpdate(id, data, options)
// 4️⃣ DELETE 4️⃣
// Model.deleteOne(filter)
// Model.deleteMany(filter)
// Model.findByIdAndDelete(id)
//  C R U D    C R U D    C R U D    C R U D    C R U D    C R U D    C R U D  
//  C R U D    C R U D    C R U D    C R U D    C R U D    C R U D    C R U D  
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





