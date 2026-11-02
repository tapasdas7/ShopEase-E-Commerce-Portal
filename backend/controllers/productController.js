const Product = require("../models/Product");
async function getProducts(req,res) {
    try { res.json(await Product.find().sort({createdAt:-1})); }
    catch(error) { res.status(500).json({message:"Could not get products"}); }
}
async function getProductById(req,res) {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({message:"Product not found"});
        res.json(product);
    } catch(error) { res.status(400).json({message:"Invalid product id"}); }
}
module.exports = {getProducts,getProductById};
