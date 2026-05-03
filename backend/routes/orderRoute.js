import express from 'express'
import {verifyStripe,placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateStatus} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

//admin features
orderRouter.post('/list',allOrders)
orderRouter.post('/status',updateStatus)

//payment features
orderRouter.post('/place',placeOrder)
orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser,placeOrderRazorpay)

//user feature
orderRouter.post('/userorders',authUser,userOrders)

//verify paymeny
orderRouter.post('/verifyStripe',authUser,verifyStripe)
export default orderRouter