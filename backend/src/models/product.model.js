import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 150
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },
        description: {
            type: String,
            required: true,
            trim: true
        },

        stock: {
            type: Number,
            min: 0,
            required: true,
            default: 0,
            validate: {
                validator: Number.isInteger,
                message: "Stock must be a whole number",
            },

        },
        images: {
            type: [
                {
                    url: {
                        type: String,
                        required: true
                    },
                    publicId: {
                        type: String,
                        required: true
                    }
                }
            ],
            default: [],
            validate: {
                validator: (images) => images.length <= 2,
                message: "A product can have a maximum of 2 images"
            }
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

export const Product = mongoose.model("Product", productSchema);