const express=require('express')
const router=express.Router()
const User=require('../models/User')
const bcrypt=require('bcryptjs')
const jwt = require('jsonwebtoken')

// Register
router.post('/register', async(req,res)=>{
    const {name,email,password,role}=req.body;
    let us=await User.findOne({email})
    if(us) return res.status(400).json({msg:'User is already registered'});
    const hashed = await bcrypt.hash(password,10)
    const user= new User({name , email , password : hashed , role});
    await user.save();
    res.json({message: 'User Registered Successfully'});
});

// login
router.post('/login' ,async (req,res)=>{
  const{email,password}=req.body;
  let user = await User.findOne({email})
  if(!user) return res.status(400).json({msg:'User not Found'});
  const isMatched= await bcrypt.compare(password, user.password);
  if(!isMatched) return res.status(400).json({msg:'Invalid Password'})
    const token =jwt.sign({id:user._id , role:user.role}, "secretkey", {expiresIn:'1h'});
res.json({token});
});

//get all profiles
router.get('/profiles', async(req,res)=>{
  const users= await User.find().select('-password')
  res.json(users);
})

// get single profile
router.get('/profile', async(req,res)=>{
  const token = req.headers['authorization'];
  if(!token) return res.status(401).json({msg:'No token provided'});
  try{
    const decoded = jwt.verify(token, 'secretkey');
    const user = await User.findById(decoded.id).select('-password');
    if(!user) return res.status(404).json({msg:'User not found'});
    res.json(user);
  }
  catch(err){
    res.status(401).json({msg:'Invalid TOken'});
  }
});

// update profile
router.put('/profile', async(req,res)=>{  
 const token = req.headers['authorization'];
 if(!token) return res.status(401).json({msg:'No token provided'});
  try{
    const decoded = jwt.verify(token, 'secretkey');
    if(decoded.id !== req.params.id) return res.status(403).json({msg:'Unauthorized'});
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true}
    );
    if(!user) return res.status(404).json({msg:'User not found'});
    res.json(user);
  }
  catch(err){
    res.status(401).json({msg:'Kuch toh error hai !'});
  }
});


module.exports=router;