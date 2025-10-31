const mongoose=require("mongoose");
const employeeSchema=new mongoose.Schema({
    
    firstname:{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        // unique:true
    },
    gender:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        unique:true,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    confirmpassword:{
        type:String,
        required:true
    }
});
const Neodata1=new mongoose.model("Neodata1",employeeSchema);  // here we can create Collection
module.exports=Neodata1; // Exports the model so it can be used in app.js.






// Schema = blueprint
// Model  = actual collection (table) in MongoDB
// Collection name will be registers (auto plural).


// Number        →   ensures only digits stored.
// unique        →   no duplicate phone numbers.
// required      →   must always be provided.
// type:String   →   must be text.
// required:true →   cannot be empty.


