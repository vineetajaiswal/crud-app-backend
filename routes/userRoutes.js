// Import express
const express = require("express");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const verifyToken = require("../middleware/authMiddleware");

const isAdmin = require("../middleware/adminMiddleware");



// Create router
const router = express.Router();



// Import controller
const {

    registerUser,

    loginUser,

    getProfile,

    getUsers,

    updateUser,

    deleteUser

} = require("../controllers/userController");



// REGISTER ROUTE//only admin can create users
router.post("/admin/create-user", verifyToken,isAdmin,registerUser);

// login route
router.post("/login", loginUser);



// GET USERS ROUTE
router.get("/", getUsers);

// .get profile
router.get(
   "/profile",
   verifyToken,
   getProfile
);

// update//normal user cannot update anymore
router.put(
   "/:id",
   verifyToken,
   isAdmin,
   updateUser
);

// delete//admin delete user
router.delete(
"/:id", 
verifyToken, 
isAdmin, 
deleteUser);




// Export router
module.exports = router;
