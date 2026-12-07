import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        image: {
            type: String,
            default: ""
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
        validate: {
            validator: Number.isInteger,
            message: "Quantity must be a whole number",
        },
        }
    },
    {
        _id: false
    }
);

const shippingAddressSchema = new mongoose.Schema(
    {
        street: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150
        },

        city: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        postalCode: {
            type: String,
            required: true,
            trim: true,
            maxlength: 20
        },

        country: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        _id: false
    }
);

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        orderItems: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: function (items) {
                    return Array.isArray(items) && items.length > 0
                },
                message: "Order must contain at least one item"
            }
        },

        shippingAddress: {
            type: shippingAddressSchema,
            required: true
        },

        paymentMethod: {
            type: String,
            enum : ['COD'],
            default: "COD",
            required: true
        },
        shippingFee: {
            type: Number,
            required: true,
            default: 0,
            min: 0,
        },
        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid"],
            default: "pending",
        },
        status: {
            type: String,
            enum: [
                "pending",
                "processing",
                "shipped",
                "delivered",
                "cancelled"
            ],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

export const Order = mongoose.model("Order", orderSchema);