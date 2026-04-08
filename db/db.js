const mongoose = require("mongoose")

const dbConnect = async () => {
    await mongoose.connect(process.env.MONGO_URI).then((res) => {
        console.log("DB connected successfully")
    }).catch((error) => {
        console.log("Something went wrong while connect DB", error)
    })
}

module.exports={dbConnect}  