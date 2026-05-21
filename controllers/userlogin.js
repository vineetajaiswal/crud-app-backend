// login user

const { registerUser, getUsers, updateUser, deleteUser } = require("./userController");

const loginUser = async (req, res) => {
    try {
        // get email and password
        const{ email, password} = req.body;

        // check user exists
        const user = await User.findOne({ email});
        // if user not found

        if(!user) {
            return res.status(400).json({
                message: "User not found"
            });

        }

        // compare password

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        // wrong psswd
        if(!isMatch) {
            return res.status(400).json({
                message: "invalid password"
            });
        }

        // generete token
        const token = Jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }

        );
        console.log("token",token)

        // success response
        res.json({
            message: "login successful",

            token
        });


    
    }

    catch(error){
        res.status(500).json({
            message:error.message
        });

    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers,
    updateUser,
    deleteUser
};