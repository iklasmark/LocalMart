const mongoose=require('mongoose');

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    product_type:{
        type:String,
        enum:['groceries','vegetable_fruite','dairy','fastfood','general_item'],
        required:true
    },
    number_of_pack:{
        type:Number,
        default:0
    }
    
})

//create Product model

const Product=mongoose.model('Products',productSchema);
module.exports=Product


//groceries==rice flour cooking oil spices 
//vegetable and fruite
//dairy and frozen =milk yogurt butter icecream
//fast-food  snacks beverage chips
//general-item  kitchneware stationery shampoo saban paste
