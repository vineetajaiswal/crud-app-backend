// Import mongoose
const mongoose = require("mongoose");



// Create schema
const userSchema = new mongoose.Schema({

    // Name
    name: {

        type: String,

        required: true

    },



    // Mobile
    mobile: {

        type: Number,

        required: true

    },



    // Email
    email: {

        type: String,

        required: true,

        unique: true

    },



    // Password
    password: {

        type: String,

        required: true

    },



    // Employee ID
    employeeId: {

        type: String,

        required: true,

        unique: true

    },
    
    role:{
    type: String,
    enum : ["user","admin"],
    default: "user"

    
}

});

// role bassed 



// Create model
const User = mongoose.model("User", userSchema);



// Export model
module.exports = User;
