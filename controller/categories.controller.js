const { failureResponse, successResponse } = require("../common/response");
const { Categories } = require("../models/categories.schema")
const getAllCategories = async (req, res) => {
    try {
        const response = await Categories.find();
        return successResponse(res, "Categories fetched successfully", response)
    } catch (error) {
        return failureResponse(res, error.message, 500)

    }
}

module.exports = { getAllCategories }