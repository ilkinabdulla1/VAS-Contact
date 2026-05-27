const mongoose = require("mongoose");

const connectdb = async () => {
    // Choose a connection method -> Connecting with *MongoDB Driver*
    try {
        (async () => {
            await mongoose.connect(
                "mongodb+srv://",
            );
            console.log("Succesfully connected to mongo db");
        })();
    } catch (error) {
        console.error(error);
    }
};

module.exports = connectdb;
