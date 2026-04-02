const express=require('express');
const router=express.Router();
const AppUser= require('../models/Appuser');
const auth=require('../middleware/authMiddleware');
const role=require('../middleware/roleMiddleware');

// get user all
router.get('/', auth , async(req,res)=>{
    const users= await AppUser.find()
     res.json(users);
});

// Add user (only admin)
router.post('/', auth , role("admin"), async(req,res)=>{
    const user= new AppUser(req.body)
    await user.save();
    res.json(user);
})

// Update (only admin)
router.put('/:id', auth , role('admin') , async(req,res)=>{
    const user = await AppUser.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(user);
});

//delete
router.delete('/:id', auth , role('admin'), async(req,res)=>{
await AppUser.findByIdAndDelete(req.params.id);
res.json({msg:"Deleted"});
});

module.exports=router;
