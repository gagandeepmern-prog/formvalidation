const express=require("express");
const path=require('path');
const app = express();
const hbs = require("hbs"); 
require("./db/conn") //⬇️connects Express with MongoDB.
const PORT = process.env.PORT || 4000;//→ defines port (4000 if not given by environment).
app.use(express.urlencoded({ extended: true }));//→→converts the raw form data into a JavaScript object & → Handles form data (HTML form submissions).
app.use(express.json());
const neo = require("./models/register"); 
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
// app.get("/register", (req, res) => {
//   res.render("register");   // make sure register.hbs exists inside /template/views
// });

app.get('/contact',(req,res)=>{
   res.render('contact');
})




// app.get("/register", async (req, res) => {
//   try {

//     const user = await neo.findOne().sort({ _id: -1 });
//     res.render("register", { user }); 
//   } catch (err) {
//     res.send(err.message);
//   }
// });



<div id="store">  
  <h2 id="storehtwo"> Latest User Data </h2>
  <table>
    <thead>
     <tr>
        <th>ID</th>
        <th>First name</th>
        <th>Last Name</th>
         <th>Email</th>
        <th>Age</th>
         <th>Actions</th>
     </tr>
    </thead>
     <tbody>    
      <tr>
        <td>{{user._id}}</td>
         <td>{{user.firstname}}</td>
        <td>{{user.lastname}}</td>
       <td>{{user.email}}</td>
        <td>{{user.age}}</td>
        <td>
          <a href="/update/{{user._id}}">Update</a>
          {{!-- <form action="/delete/{{user._id}}" method="POST" style="display:inline;"> --}}
           <button type="submit">Delete</button>
          {{!-- </form> --}}
        </td>
      </tr>
    </tbody>
  </table>
</div>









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

    const users = await neo.find();
 res.render('register', { users });







    // Success response
    // res.status(201).render("login")
  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).send("❌ Error: " + err.message);
  }
});



app.post("/login1", async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("Request body:", req.body);

        const user = await neo.findOne({ email:email });
        console.log("User found:", user);

        res.render("index");
        console.log("Login successful for:", user.email);

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).render("login", { error: "Server error" });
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





