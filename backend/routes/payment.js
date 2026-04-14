import express from "express";
import Razorpay from "razorpay";

const router = express.Router();

console.log("KEY:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET:", process.env.RAZORPAY_KEY_SECRET);

const razorpay = new Razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
});

// create order
router.post("/create-order", async(req, res) => {
    try{
        const{amount} = req.body;

        const options = {
            amount:amount*100,
            currency:"INR",
            receipt:`receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        res.json(order);
    } catch(err){
        console.log(err);
        res.status(500).json({
            msg:"Failed to create order!"
        });
    }
});

export default router;