const mongoose = require("mongoose");

const connectdb = async () => {
    // Choose a connection method -> Connecting with *MongoDB Driver*
    try {
        (async () => {
            await mongoose.connect(
                "mongodb+srv://vascontact:vas20Contact19.@cluster0.kilrwsq.mongodb.net/vaascontact",
            );
            console.log("Succesfully connected to mongo db");
        })();
    } catch (error) {
        console.error(error);
    }
};

module.exports = connectdb;