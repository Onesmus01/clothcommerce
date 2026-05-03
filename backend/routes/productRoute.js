import express from 'express'
import {listProducts,removeProduct,singleProduct,addProduct} from '../controllers/productController.js'
// import upload from '../middleware/multer.js'
import adminAuth from '../middleware/adminAuth.js'
const productRouter = express.Router()
import multer from 'multer'

const storage = multer.diskStorage({
    filename: function(req,file,callback) {
        callback(null,file.originalname)
    }
})

const upload = multer({storage})


productRouter.post(
    '/add',
    upload.fields([
        { name: 'image1', maxCount: 1 },
        { name: 'image2', maxCount: 1 },
        { name: 'image3', maxCount: 1 },
        { name: 'image4', maxCount: 1 }
    ]),
    addProduct
);
productRouter.post('/single',singleProduct)
productRouter.post('/remove',removeProduct)
productRouter.get('/list',listProducts)

export default productRouter