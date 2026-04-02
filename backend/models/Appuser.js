const mongoose=require('mongoose')

const appUserSchema=new mongoose.Schema({
    name:{ type:String , required:true},
    email :{type:String , required:true},
    age:{type:String , required:true},
    department:{type:String , required:true},
    role : {type:String , default:'user'}
});
module.exports=mongoose.model("AppUser",appUserSchema);
