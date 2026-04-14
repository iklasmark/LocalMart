const express = require('express');
const router = express.Router();
const Product = require('../Models/Products');
const User = require('../Models/User');
const { jwtAuthMiddleware, GenerateToken } = require('../jwt');

const checkowner=async(userid)=>{
    const user=await User.findById(userid);
    if(user.role==='owner') return true;
    else return false;
}


//post route to add product
router.post('/add',jwtAuthMiddleware, async (req, res) => {
    try {
        const data = req.body;  //data in req body

        const user = req.user;  //here user get from jwtAuthMiddleware

        const userid = user.data.id;   //we get user in data object format so user.data.id used

        //check user is admin or not admin can only add candidate
        if(! await checkowner(userid)){
            return res.status(403).json({message:"User should have owner role. only owner can add product"})
        }
        const newProduct = new Product(data);

        const response = await newProduct.save();  //save the data
        console.log('Data Saved');

        res.status(200).json({ response: response })


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

//get data
router.get('/', async (req, res) => {
    try {
        const data = await Product.find();
        console.log("Data Fetched");
         res.status(200).json({ data })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
//get specific one data
router.get('/:product_type', async (req, res) => {
    try {
        const product_type = req.params.product_type;  //get from url params
        if (product_type == 'groceries' || product_type == 'vegetable_fruite' || product_type == 'dairy'
            || product_type == 'fastfood' || product_type == 'general_item') 
        {
            const response = await Product.find({ product_type: product_type });
            console.log("data fetched");
            res.status(200).json({ response })
        }
        else {
            res.status(404).json({ error: 'Invalid work type' })
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

//update the product data
router.put('/:id',jwtAuthMiddleware, async (req, res) => {
    try {
        const id = req.params.id;  //get from url params
        const updateData = req.body //get data from body

        const user = req.user;  //here user get from jwtAuthMiddleware

        const userid = user.data.id;   //we get user in data object format so user.data.id used

        //check user is admin or not admin can only add candidate
        if(! await checkowner(userid)){
            return res.status(403).json({message:"User should have owner role. only owner can update product"})
        }

        const response = await Product.findByIdAndUpdate(id, updateData, {
            new: true, //return update document
            runValidators: true //run mongoose validation
        })
        if (!response) {
            return res.status(404).json({ error: 'Product not found' })
        }
        console.log("data updated");
        res.status(200).json({ response })


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
//delete the product

router.delete('/:id',jwtAuthMiddleware, async (req, res) => {
    try {
        const id = req.params.id;  //get from url params

        const user = req.user;  //here user get from jwtAuthMiddleware

        const userid = user.data.id;   //we get user in data object format so user.data.id used

        //check user is admin or not admin can only add candidate
        if(! await checkowner(userid)){
            return res.status(403).json({message:"User should have owner role. only owner can delete product"})
        }

        const response = await Product.findByIdAndDelete(id)  //delete perticular product
        if (!response) {
            return res.status(404).json({ error: 'product not found' })
        }
        console.log("data deleted");
        res.status(200).json({ message: 'product data deleted' })


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

module.exports=router