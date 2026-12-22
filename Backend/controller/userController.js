const userService= require('../service/UserService')

async function  createUser( req ,res){
   try{
     const {name,email,password} = req.body;

    const user = await userService.createUser({name,email,password});
    res.status(201).json(user)
   }catch(error) { 
res.status(400).json({message:error.message})
   }
} 

async function loginUser(req,res) {
   try {
    const {email,password}= req.body;
const user = await userService.loginUser({email,password})
res.json(user)
   } catch (error) {
    res.status(400).json({message:error.message})
   } 
}
module.exports={createUser,loginUser};