const express = require("express")
const { getAllCategories } = require("../controller/categories.controller")

const router = express.Router()

router.get("/", getAllCategories)

module.exports = router
