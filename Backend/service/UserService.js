const User= require('../model/User')

async function createUser({name,email,password}) {
    if(!name || !email || !password ){
        throw new Error("All Field Most be filled");
        
    }
    const exist = await User.findOne({where:{email}})
    if(exist) throw new Error("User exits");
    
 const user= await User.create({name,email,password})
 return user
    
}
async function loginUser(data){
    const {email, password}=data;

    if(!email || !password)throw new Error("All fields are required");
    const user= await User.findOne({where:{email}})
    if(!user || user.password !== password)throw new Error("User not found or wrong details");
    return user;
    
    
}

module.exports= {createUser, loginUser}