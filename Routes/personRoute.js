const express = require('express');
const router = express.Router();
const User = require('../Models/User');
const Purchase = require('../Models/purchase')
const { jwtAuthMiddleware, GenerateToken } = require('../jwt');
//post route to add user
router.post('/signup', async (req, res) => {
    try {
        const data = req.body;  //data in req body
        const newUser = new User(data);

        const response = await newUser.save();  //save the data
        console.log('Data Saved');

        //create jwt token
        const payload = {
            id: response.id,
            username: response.username
        }

        const token = GenerateToken(payload);  //token generated
        console.log("Token is:", token)
        res.status(200).json({ response: response, token: token })


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

//login route
router.get('/login', async (req, res) => {
    try {
        const { username, password } = req.body  //data in req body

        const user = await User.findOne({ username: username })  //find user

        //if user not found
        if (!user || (user.password !== password)) {
            return res.status(401).json({ error: 'Invalid username or password' })
        }

        //generate token
        const payload = {
            id: user.id,
            username: user.username
        }

        const token = GenerateToken(payload);

        res.status(200).json({ token: token });


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
//profile route we get user information from jwt payload 
router.get('/profile', jwtAuthMiddleware, async (req, res) => {
    try {
        const user = req.user;
        console.log("User data:", user);

        const userid = user.data.id;   //we get user in data object format so user.data.id used
       
        const userData = await User.findById(userid);
        
        if (!(userData)) {
            return res.status(404).json({ error: "User not found" });
        }
        else res.status(200).json(userData)


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

//get data
router.get('/', jwtAuthMiddleware, async (req, res) => {
    try {
        const data = await User.find({}, '-_id -username -password');
        console.log("Data Fetched");
        res.status(200).json({ data })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
// buy one data
router.post('/purchase', jwtAuthMiddleware, async (req, res) => {
    try {
        const data = req.body;  //data in req body
        const newPurchase = new Purchase(data);

        const response = await newPurchase.save();  //save the data
        console.log('Data Saved');

        const userid = req.user.data.id;   //we get user in data object format so user.data.id used

        const username = req.user.data.username

        response.orderby.push({ userId: userid, username: username });

        await response.save();
        res.status(200).json({ response: response })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
//update specific one data
router.put('/:updateId', jwtAuthMiddleware, async (req, res) => {
    try {
        const UpdateData = req.body;  //data in req body

        const dataId = req.params.updateId;   //get candidate id from url

        

        const update = await Purchase.findByIdAndUpdate(dataId, UpdateData, {
            new: true, //return update document
            runValidators: true //run mongoose validation
        })

        if (!update) {
            return res.status(404).json({ message: "Data not found" })
        }

        console.log("Data updated");
        res.status(200).json({ message: "Data updated" })


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})
//delete specific one data
router.delete('/:deleteId', jwtAuthMiddleware, async (req, res) => {
     try {
        const deleteId=req.params.deleteId;   //get candidate id from url


        const response = await Purchase.findByIdAndDelete(deleteId)   //delete perticular candidate
        
        if (!response) {
            return res.status(404).json({ error: 'Data not found' })
        }
        console.log("Data deleted");
        res.status(200).json({ message: 'data deleted' })


    }
    catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})



module.exports = router