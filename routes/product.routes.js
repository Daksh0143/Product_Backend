const express = require("express")
const { CreateProduct, GetProductList, DeleteProduct } = require("../controller/product.controller")

const router = express.Router()

router.post("/create", CreateProduct)
router.get("/list", GetProductList)
router.delete("/:id", DeleteProduct)

module.exports = router
