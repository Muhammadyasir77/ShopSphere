import { AsyncHandler } from "../middlewares/AsyncHandler.middleware.js"
import {ApiError} from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import { Order } from "../models/order.model.js"
import { Product } from "../models/product.model.js" 
import mongoose from "mongoose"
import {User} from "../models/user.model.js"

const createOrder = AsyncHandler (async (req, res) => {

    const { orderItems, shippingAddress, paymentMethod = "COD"} = req.body || {}

    if (!Array.isArray(orderItems) || orderItems.length === 0) {
        throw new ApiError(400, "Order must contain at least one item")
    }

    if (!shippingAddress || typeof shippingAddress !== "object") {
        throw new ApiError(400, "Shipping address is required");
    }

    const { street, city, postalCode, country } = shippingAddress;

    if (
        typeof street !== "string" || !street.trim() ||
        typeof city !== "string" || !city.trim() ||
        typeof postalCode !== "string" || !postalCode.trim() ||
        typeof country !== "string" || !country.trim()
    ) {
        throw new ApiError(400, "A complete shipping address is required and all fields must be valid text");
    }
    if (paymentMethod !== "COD") {
        throw new ApiError(400, "Unsupported payment method")
    }


    for (const item of orderItems) {  // validate each order item
        if ( !item || typeof item !== "object" || !mongoose.isValidObjectId(item.product))
        {
            throw new ApiError(400, "Invalid product ID")
        }

        if ( !Number.isInteger(item.quantity) || item.quantity < 1) 
        {
            throw new ApiError( 400, "Quantity must be a positive whole number")
        }
    }

    const productIds = orderItems.map((item) => String(item.product));
    if (new Set(productIds).size !== productIds.length) {
        throw new ApiError(400, "Duplicate products are not allowed. Combine quantities instead.");
    }

    const session = await mongoose.startSession();
    let createdOrder;

    try {
        await session.withTransaction(async () => {
            let itemsPrice = 0;
            const finalOrderItems = [];

            for (const item of orderItems) {
                // ATOMIC UPDATE --> Find it, make sure we have enough stock, and deduct it all at once
                const dbProduct = await Product.findOneAndUpdate(
                    {
                        _id: item.product,
                        isActive: true,
                        stock: { $gte: item.quantity } 
                    },
                    {
                        $inc: { stock: -item.quantity } // deduct stock
                    },
                    {
                        returnDocument: "after",
                        session  // Pass session so this action is part of safety bubble
                    }
                );

                if (!dbProduct) {
                    const failedProduct = await Product.findById(item.product); // for just to see its current state

                    //If it truly doesn't exist or is inactive
                    if (!failedProduct || failedProduct.isActive === false) {
                        throw new ApiError(400, `Product with ID ${item.product} is unavailable or deleted.`);
                    } 
                    else {
                        throw new ApiError(400, `Not enough stock for ${failedProduct.name}. Only ${failedProduct.stock} left.`);
                    }
                }

                itemsPrice += dbProduct.price * item.quantity;

                finalOrderItems.push({
                    product: dbProduct._id,
                    name: dbProduct.name,
                    price: dbProduct.price,
                    quantity: item.quantity
                });
            }

            const shippingFee = 200;
            const totalPrice = itemsPrice + shippingFee;

            // Create the order inside the safety bubble
            const orders = await Order.create(
                [{
                    user: req.user._id,
                    orderItems: finalOrderItems,
                    shippingAddress: {
                        street: shippingAddress.street.trim(),
                        city: shippingAddress.city.trim(),
                        postalCode: shippingAddress.postalCode.trim(),
                        country: shippingAddress.country.trim()
                    },
                    paymentMethod,
                    shippingFee,
                    totalPrice
                }],
                { session }
            );

            createdOrder = orders[0];
        });
    } finally {
        await session.endSession();
    }


    return res.status(201)
    .json(
        new ApiResponse(201,"Order placed successfully",createdOrder)
    )
})

const getMyOrders = AsyncHandler(async (req, res) => {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10))

    const skip = (page - 1) * limit;

    const [orders, totalOrders] = await Promise.all([
        Order.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Order.countDocuments({ user: req.user._id })
    ]);

    return res.status(200).json(
        new ApiResponse(200, "Your orders fetched successfully", {
            orders,
            pagination: {
                currentPage: page,
                limit,
                totalOrders,
                totalPages: Math.ceil(totalOrders / limit)
            }
        })
    )
})

const getAllOrders = AsyncHandler(async (req, res) => {
    const page = Math.max(  1, Number.parseInt(req.query.page, 10) || 1 )

    const limit = Math.min( 50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10))

    const skip = (page - 1) * limit

    const allowedStatuses = [
        "pending", "processing",
        "shipped", "delivered",
        "cancelled"
    ]

    const { status } = req.query

    if (status && !allowedStatuses.includes(status)) {
        throw new ApiError(400, "Invalid order status")
    }

    const filter = status ? { status } : {}

    const [orders, totalOrders] = await Promise.all([
        Order.find(filter)
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Order.countDocuments(filter)
    ])

    return res.status(200).json(
        new ApiResponse(200, "All orders fetched successfully", {
            orders,
            pagination: {
                currentPage: page,
                limit,
                totalOrders,
                totalPages: Math.ceil(totalOrders / limit)
            }
        })
    )
})

const updateOrderStatus = AsyncHandler(async (req, res) => {
    const { orderId } = req.params
    const { status } = req.body || {}

    const allowedStatuses = [
        "pending",
        "processing",
        "shipped",
        "delivered",
        "cancelled"
    ]

    if (!mongoose.isValidObjectId(orderId)) {
        throw new ApiError(400, "Invalid order ID")
    }

    if (!allowedStatuses.includes(status)) {
        throw new ApiError(400, "Invalid order status")
    }

    const allowedTransitions = {
        pending: ["processing", "cancelled"],
        processing: ["shipped", "cancelled"],
        shipped: ["delivered"],
        delivered: [],
        cancelled: []
    }

    const session = await mongoose.startSession()
     let updatedOrder

    try {
        await session.withTransaction(async () => {
        const order = await Order.findById(orderId).session(session)

        if (!order) {
            throw new ApiError(404, "Order not found")
        }

        if (!allowedTransitions[order.status].includes(status)) {
            throw new ApiError( 400, `Cannot change order status from ${order.status} to ${status}`)
        }

        // Restore stock when cancelling an order.
        if (status === "cancelled") {
            for (const item of order.orderItems) 
            {
                const result = await Product.updateOne(
                    { _id: item.product },
                    { $inc: { stock: item.quantity } },
                    { session }
                )

            if (result.matchedCount !== 1) {
                throw new ApiError( 409, `Cannot cancel order because product ${item.product} no longer exists` )
            }
            }
        }

        order.status = status;
        await order.save({ session })

        updatedOrder = order
        })
    } finally {
        await session.endSession();
    }

    return res.status(200)
    .json(
        new ApiResponse(
            200, "Order status updated successfully", updatedOrder
        )
    )
})

const getMyOrderById = AsyncHandler(async (req, res) => {
    const { orderId } = req.params;

    if (!mongoose.isValidObjectId(orderId)) {
        throw new ApiError(400, "Invalid order ID");
    }

    const order = await Order.findOne({
        _id: orderId,
        user: req.user._id
    })

    if (!order) {
        throw new ApiError(404, "Order not found");
    }

    return res.status(200)
    .json(
        new ApiResponse( 200, "Order fetched successfully",order)
    )
})

const cancelMyOrder = AsyncHandler(async (req, res) => {
    const { orderId } = req.params

    if (!mongoose.isValidObjectId(orderId)) {
        throw new ApiError(400, "Invalid order ID");
    }

    const session = await mongoose.startSession();
    let cancelledOrder;

    try {
        await session.withTransaction(async () => {
        // Find an order belonging to the logged in customer
        const order = await Order.findOne({
            _id: orderId,
            user: req.user._id
        }).session(session);

        if (!order) {
            throw new ApiError(404, "Order not found");
        }

        if (order.status !== "pending") {
            throw new ApiError(400, "Only pending orders can be cancelled")
        }

        // Restore product stock
        for (const item of order.orderItems) 
        {
            const result = await Product.updateOne(
            { _id: item.product },
            { $inc: { stock: item.quantity } },
            { session }
            )

            if (result.matchedCount !== 1)
            {
                throw new ApiError(409,"Unable to restore stock for a product in this order")
            }
        }

        order.status = "cancelled";
        await order.save({ session });

        cancelledOrder = order;
        })
    } finally {
        await session.endSession();
    }

    return res.status(200)
    .json(
        new ApiResponse(
        200,"Order cancelled successfully", cancelledOrder
        )
    )
})


const getOrderById = AsyncHandler(async (req, res) => {
    const { orderId } = req.params;

    if (!mongoose.isValidObjectId(orderId)) {
        throw new ApiError(400, "Invalid order ID");
    }

    const order = await Order.findById(orderId)
        .populate("user", "name email");

    if (!order) {
        throw new ApiError(404, "Order not found");
    }

    return res.status(200).json(
        new ApiResponse(
            200,
            "Order fetched successfully",
            order
        )
    );
});


const getOrderAnalytics = AsyncHandler(async (req, res) => {

    // 1. Total revenue from delivered orders
    const revenueResult = await Order.aggregate([
        { $match: { status: "delivered" } },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: "$totalPrice" }
            }
        }
    ]);

    // 2. Total orders
    const totalOrders = await Order.countDocuments();

    // 3. Pending orders
    const pendingOrders = await Order.countDocuments({
        status: "pending"
    });

    // 4. Total customers
    const totalCustomers = await User.countDocuments({
        role: "customer"
    });

    // 5. Best-selling products
    const bestSellingProducts = await Order.aggregate([
        { $match: { status: "delivered" } },
        { $unwind: "$orderItems" },
        {
            $group: {
                _id: "$orderItems.product",
                name: { $first: "$orderItems.name" },
                quantitySold: {
                    $sum: "$orderItems.quantity"
                },
                revenue: {
                    $sum: {
                        $multiply: [
                            "$orderItems.price",
                            "$orderItems.quantity"
                        ]
                    }
                }
            }
        },
        { $sort: { quantitySold: -1 } },
        { $limit: 5 }
    ]);

    // 6. Sales overview (last 7 days)
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 6);
    startDate.setHours(0, 0, 0, 0);

    const salesOverview = await Order.aggregate([
        {
            $match: {
                status: "delivered",
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: {
                    $dateToString: {
                        format: "%Y-%m-%d",
                        date: "$createdAt"
                    }
                },
                revenue: { $sum: "$totalPrice" },
                orders: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    return res.status(200).json(
        new ApiResponse(
            200,
            "Order analytics fetched successfully",
            {
                totalRevenue:
                    revenueResult[0]?.totalRevenue || 0,
                totalOrders,
                pendingOrders,
                totalCustomers,
                bestSellingProducts,
                salesOverview
            }
        )
    );
});

export { 
    createOrder, 
    getMyOrders, 
    getAllOrders,
    updateOrderStatus,
    getMyOrderById,
    cancelMyOrder,
    getOrderById,
    getOrderAnalytics
 }