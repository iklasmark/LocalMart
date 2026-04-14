const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
    name: {
        type: [String],
        required: true
    },
    price: {
        type: [Number],
        required: true
    },
    number_of_pack: {
        type: [Number],
        default: [0]
    },
    orderby: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                require: true
            },
            username: {
                type: String,
                ref: 'User',
                require: true
            }
        }
    ]


})

//create Purchase model

const Purchase = mongoose.model('Purchase', purchaseSchema);
module.exports = Purchase



