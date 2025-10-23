const UserModel = require("../Model/UserModel")

async function addUser(req,res) {
    try {
        const {name,email,password} = req.body;

        if (!name || !email || !password) {
            return res.status(404).json({
                messgae:"All fields are required",
                status:"failed",
            })
        }

        const userResponse = await UserModel.create({name,email,password});

        res.status(201).json({
            message:"User added",
            status:"success"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            messgae:"Internal Server Error",
            status:"failed",
            error:error
        })
    }
}

module.exports={addUser}