import productModel from '../models/productModel.js';
import {v2 as cloudinary} from 'cloudinary'


const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller, properties } = req.body;
        const image1 = req.files.image1 && req.files.image1[0] 
        const image2 = req.files.image2 && req.files.image2[0] 
        const image3 = req.files.image3 && req.files.image3[0] 
        const image4 = req.files.image4 && req.files.image4[0] 

        const images = [image1,image2,image3,image4].filter((item)=> item !== undefined)

        let imagesUrl = await Promise.all(
            images.map(async (item)=> {
                let result = await cloudinary.uploader.upload(item.path,{resource_type: 'image'})
                return result.secure_url
            })
        )

        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: Array.isArray(sizes) ? sizes.map(s => s.split("/")).flat() : [],
            image: imagesUrl,
            date: Date.now()
        }

        const product = new productModel(productData)
        await product.save()

        res.json({success: true, msg: 'product added'})




    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while adding the product',
            error: error.message, 
        });
    }
};


const listProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({ success: true, products });
    } catch (error) {
        console.error('Error listing products:', error); // Logs the complete error
        res.status(500).json({ success: false, message: 'Failed to retrieve products. Please try again later.' });
    }
};


const removeProduct = async (req, res) => {
    try {
        const { id } = req.body; // Destructure id from request body
        console.log('Request body for removal:', req.body); // Log the request body

        const product = await productModel.findById(id);
        if (!product) {
            console.log('Product not found with ID:', id); // Log the ID if not found
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        await productModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Product removed" });
    } catch (error) {
        console.error('Error removing product:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body; // Destructure productId from request body
        const product = await productModel.findById(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.json({ success: true, product });
    } catch (error) {
        console.error('Error fetching single product:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Export all the functions
export { addProduct, listProducts, removeProduct, singleProduct };
