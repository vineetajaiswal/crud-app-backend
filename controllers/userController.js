// Import User model
const User = require("../models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



// REGISTER USER
const registerUser = async (req, res) => {

    try {
        // hash passsword
        const hashedPassword = await bcrypt.hash(req.body.password, 10);



        // Create new user
        const newUser = new User({

            name: req.body.name,

            mobile: req.body.mobile,

            email: req.body.email,

            password: hashedPassword,// hashedpswd

            employeeId: req.body.employeeId,

            role: req.body.role

        });



        // Save user into MongoDB
        await newUser.save();



        // Send success response
        res.status(201).json({

            message: "User Registered",

            user: newUser

        });

    }

    catch(error) {

        res.status(500).json({

            message: "Server Error",

            error: error.message

        });

    }

};


// login user

const loginUser = async (req, res) => {

    try {

        // get email and password
        const { email, password } = req.body;

        // check user exists
        const user = await User.findOne({ email });

        // if user not found
        if (!user) {

            return res.status(400).json({

                message: "User Not Found"

            });

        }

        // compare password
        const isMatch = await bcrypt.compare(

            password,
            user.password

        );

        // invalid password
        if (!isMatch) {

            return res.status(400).json({

                message: "Invalid Password"

            });

        }

        // generate token
        const token = jwt.sign(

            {
                id: user._id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );

        // success response
        res.json({

            message: "Login Successful",

            token

        });

    }

    catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

};

// getprofile

const getProfile = async (req, res) => {

   try {

      const user = await User.findById(req.user.id).select("-password");

      res.json(user);

   } catch(error) {

      res.status(500).json({
         message: error.message
      });

   }

};



// GET USERS
const getUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    }

    catch(error) {

        res.status(500).json({

            message: "Server Error"

        });

    }

};

// UPDATE USER
const updateUser = async (req, res) => {

    try {

        // Update user by ID
        const updatedUser = await User.findByIdAndUpdate(

            // ID from URL
            req.params.id,



            // Updated data
            req.body,



            // Return updated document
            { new: true }

        );



        // Send response
        res.json({

            message: "User Updated",

            user: updatedUser

        });

    }

    catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

};
// DELETE USER
const deleteUser = async (req, res) => {

    try {

        // Find user by ID and delete
        await User.findByIdAndDelete(

            req.params.id

        );



        // Send success response
        res.json({

            message: "User Deleted Successfully"

        });

    }

    catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// EXPORT FUNCTIONS
module.exports = {

    registerUser,

    loginUser,

    getProfile,

    getUsers,

    updateUser,

    deleteUser

};