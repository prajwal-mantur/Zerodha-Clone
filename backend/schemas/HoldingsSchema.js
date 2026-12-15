const mongoose = require("mongoose");

const HoldingsSchema = new mongoose.Schema({
    name: {
        type :String
    },
    qty : {
        type : Number
    },
    avg : {
        type: Number
    },
    price: Number,
    net: String,
    day: String
});

module.exports = {
    HoldingsSchema
};