const { useParams } = require("react-router-dom");

const User = require("../models/user.model")
const User_id= useParams()
const create = async () => {
  const { name, password, email, mobile }=req.body
  try{
    const res = await User.create({
    name,
    password,
    email,
    mobile,
  });
res.Stauts(501).json({
    success:true,
    message:"user Created Successful",
    data:res.data
})
  }catch(error){
    res.Status(400).json({
        success:false,
    message:"user created failed"
    
    })
  
  };
};

const list =async () => {
    try {
        const res =  await User.findOne(name,email)
        res.Status(200).json({
            success:true,
            message:"user list Successful",
            data:res.data
        })
    } catch (error) {
        res.Status(400).json({
        success:false,
    message:"user list failed"
    })
    }
}
const update =async()=>{
    try {
        const res = await User.findByUpdate(req.boay.User_id,{new:true})
         res.Status(200).json({
        success:true,
    message:"user edits successful",
    data:res.data
    })
    } catch (error) {
 res.Status(400).json({
        success:false,
    message:"user edits failed"
    })
        
    }
}

const destory =async()=>{
    try {
        const res=await  User.findByDelete()
         res.Status(500).json({
        success:true,
    message:"user delete successful",
    data:res.data
    })
        } catch (error) {
             res.Status(400).json({
        success:false,
    message:"user delete failed"
    })
        
    }
}
module.export={create,list,update,destory}