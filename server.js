const express = require("express")
const { dbConnect } = require("./db/db")
const cors = require("cors")
require("dotenv").config()
const productRoutes = require("./routes/product.routes")
const categoriesRoutes = require("./routes/categories.routes")
const PORT = process.env.PORT

const app = express()

app.use(express.json())
app.use(cors())

dbConnect()

app.use("/api/v1/products", productRoutes)
app.use("/api/v1/categories", categoriesRoutes)

app.listen(PORT, () => {
    console.log(`Server is listening on PORT number ${PORT}`)
})