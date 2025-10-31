const mongoose = require('mongoose');//Acts as bridge btw Nodejs & MongoDB. It allows us to define schemas and interact with database easily.

//      Connect  to  MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/formconnect", {
//   useNewUrlParser: true,     //P reads text or data into a format that computers can understand.
//   useUnifiedTopology: true,  //→ enables MongoDB’s new connection engine for stability.
}).then(() => {
    console.log("✅ Connection created with DB");
}).catch((err) => {
    console.log("❌ No connection created:", err);
});




// const mongoose=require('mongoose');
// mongoose.connect("mongodb://127.0.0.1/formconnect").then(()=>{
//     console.log("connection create with db")
// }).catch((e)=>{
//     console.log("no connection create");
// })









