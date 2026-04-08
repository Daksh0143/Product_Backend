const { default: mongoose } = require("mongoose")
const { failureResponse, successResponse } = require("../common/response")
const { Product } = require("../models/product.schema")

const CreateProduct = async (req, res) => {
    try {
        const { name, description, quantity, categories } = req.body

        if (!name || !description || !quantity || !Array.isArray(categories) || categories.length === 0) {
            return failureResponse(res, "All fields are required and categories should be an array", 400)
        }

        const ExistingProduct = await Product.findOne({ name })

        if (ExistingProduct) {
            return failureResponse(res, "Product already exists", 400)
        }

        const data = await Product.create({ name, description, quantity, categories })
        return successResponse(res, "Product created successfully", data)
    } catch (error) {
        return failureResponse(res, error.message, 500)
    }
}

const GetProductList = async (req, res) => {
    try {

        let {
            page = 1,
            limit = 10,
            search = "",
            categories
        } = req.query;

        page = Number(page);
        limit = Number(limit);
        const skip = (page - 1) * limit;

        const matchStage = {};

        if (search) {
            matchStage.name = {
                $regex: search,
                $options: "i"
            };
        }

        if (categories) {
            matchStage.categories = {
                $in: categories.split(",").map(id => new mongoose.Types.ObjectId(id))
            };
        }

        const pipeline = [
            { $match: matchStage },

            // Sort by "Product added on"
            { $sort: { createdAt: -1 } },

            // Join categories
            {
                $lookup: {
                    from: "categories",
                    localField: "categories",
                    foreignField: "_id",
                    as: "categories"
                }
            },

            // Pagination + total count
            {
                $facet: {
                    data: [
                        { $skip: skip },
                        { $limit: limit }
                    ],
                    totalCount: [
                        { $count: "count" }
                    ]
                }
            }
        ];

        const result = await Product.aggregate(pipeline);

        const products = result[0]?.data || [];
        const total = result[0]?.totalCount[0]?.count || 0;
        const totalPages = Math.ceil(total / limit);

        return successResponse(res, "Product list fetched successfully", {
            products,
            pagination: {
                total,
                page,
                limit,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });


    } catch (error) {
        return failureResponse(res, error.message, 500)


    }
}

const DeleteProduct = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return failureResponse(res, "Product id is required", 400)
    }
    try {
        const data = await Product.findByIdAndDelete(id)
        return successResponse(res, "Product deleted successfully", data)
    } catch (error) {
        return failureResponse(res, error.message, 500)
    }


}
module.exports = { CreateProduct, GetProductList,DeleteProduct }