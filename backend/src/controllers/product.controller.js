import { Product } from "../models/product.model.js"
import { Category } from "../models/category.model.js"
import { AsyncHandler } from "../middlewares/AsyncHandler.middleware.js"
import { ApiError } from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import mongoose from "mongoose"
import { uploadToCloudinary, cloudinary } from "../utils/FileUploads.js"




const getProducts = AsyncHandler(async (req, res) => {
    const { search, category, minPrice, maxPrice, sort = "newest" } = req.query
    
    const filter = {
        isActive: {$ne : false},
    }

    if (search && search.trim()) 
    {
        filter.name = {
        $regex: search.trim(),
        $options: "i",
        };
    }

    if(category) 
    {
        if (!mongoose.isValidObjectId(category)) {
        throw new ApiError(400, "Invalid category ID");
        }

        filter.category = category;
    }

    if (minPrice || maxPrice) {
        filter.price = {};

        if (minPrice) {
            const min = Number(minPrice);
            
            if (isNaN(min) || min < 0) {
                throw new ApiError(400, "Minimum price must be a valid non-negative number");
            }
            filter.price.$gte = min;
        }

        if (maxPrice) {
            const max = Number(maxPrice);
            
            if (isNaN(max) || max < 0) {
                throw new ApiError(400, "Maximum price must be a valid non-negative number");
            }
            filter.price.$lte = max;
        }

        if (filter.price.$gte !== undefined && filter.price.$lte !== undefined) {
            if (filter.price.$gte > filter.price.$lte) {
                throw new ApiError(400, "Minimum price cannot exceed maximum price");
            }
        }
    }

    // Get pagination values
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (!Number.isInteger(page) || page < 1) {
        throw new ApiError(400, "Page must be a positive integer");
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        throw new ApiError(400, "Limit must be between 1 and 100");
    }

    const skip = (page - 1) * limit;

    const sortOptions = {
        newest: { createdAt: -1 },
        oldest: { createdAt: 1 },
        price_asc: { price: 1 },
        price_desc: { price: -1 },
    }

    if (!Object.hasOwn(sortOptions, sort)) {
        throw new ApiError(
            400, "Invalid sort option. Use newest, oldest, price_asc, or price_desc"
        )
    }

    const sortOrder = sortOptions[sort];

    // Fetch products and total count
    const [products, totalProducts] = await Promise.all(
     [
        Product.find(filter)
            .populate("category", "name slug")
            .sort(sortOrder)
            .skip(skip)
            .limit(limit)
        ,
        Product.countDocuments(filter),
    ])

    const totalPages = Math.ceil(totalProducts / limit);

    

    res.status(200).json(
    new ApiResponse(200, "Products fetched successfully", {
        products,
        pagination: {
        totalProducts,
        currentPage: page,
        totalPages,
        limit,
        },
    })
    )
})

const getRelatedProducts = AsyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!mongoose.isValidObjectId(productId)) {
    throw new ApiError(400, "Invalid product ID");
  }

  //Find the current active product
  const product = await Product.findOne({
    _id: productId,
    isActive: true,
  });

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  // Find other active products in the same category
  const relatedProducts = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
    isActive: true,
  })
    .populate("category", "name slug")
    .sort({ createdAt: -1 })
    .limit(2);

  res.status(200).json(
    new ApiResponse(
      200,
      "Related products fetched successfully",
      relatedProducts
    )
  );
});

const getProductById = AsyncHandler (async (req, res) => {

    const {productId} = req.params

    if (!mongoose.isValidObjectId(productId)) 
    {
        throw new ApiError(400, "Invalid product ID");
    }

    const product = await Product.findOne({
        _id: productId,
        isActive: {$ne : false},
    }).populate("category", "name slug")

    if (!product)
    {
        throw new ApiError(404, "Product not found!")
    }

    res.status(200)
    .json(
        new ApiResponse(200, "Product fetched successfully", product)
    )
})

const createProduct = AsyncHandler ( async (req, res) => {

    const {name, price, description, stock, category} = req.body

    if (name == null || price == null || description == null || stock == null || !category ) 
    {
        throw new ApiError(400, "Name, price, description, stock and category are required")
    }

    if (!mongoose.isValidObjectId(category)) {
        throw new ApiError(400, "Invalid category ID");
    }
    const categoryExists = await Category.findById(category)
    if (!categoryExists)
    {
        throw new ApiError(404, "Category not found!")
    }
    
    if (!req.files || req.files.length === 0) { // Require at least one image
        throw new ApiError(400, "Please upload at least one product image");
    }

    const uploadedImages = [];

    try {
      for (const file of req.files) {
      const result = await uploadToCloudinary(file.buffer) // Upload images to Cloudinary

        uploadedImages.push({
            url: result.secure_url,
            publicId: result.public_id,
        })
      }

    const product = await Product.create({
        name, 
        price,
        description,
        stock, 
        images: uploadedImages,
        category
    })

    res.status(201)
    .json( new ApiResponse(201, "Product created successfully", product))

    } catch (error) 
    {
    // Cleanup uploaded Cloudinary images if product creation fails
     await Promise.allSettled(
      uploadedImages.map((image) =>
        cloudinary.uploader.destroy(image.publicId)
      )
    )

    throw error
  }
})

const updateProduct = AsyncHandler (async (req, res) => {

    const {productId} = req.params

    if (!mongoose.isValidObjectId(productId)) {
        throw new ApiError(400, "Invalid product ID");
    }

    const product = await Product.findById(productId);

    if (!product || product.isActive === false) {
        throw new ApiError(404, "Product not found");
    }

    const body = req.body || {};
    const allowedUpdates = ["name", "price", "description", "stock", "category"]
    const updateFields = {}

    allowedUpdates.forEach((field) => {
        if (body[field] !== undefined) {
            updateFields[field] = body[field];
        }
    });

    if (Object.keys(updateFields).length === 0 && (!req.files || req.files.length === 0)) 
    {
        throw new ApiError(400, "No valid fields or images provided");
    }

    if (updateFields.category !== undefined) {
        if (!mongoose.isValidObjectId(updateFields.category)) {
            throw new ApiError(400, "Invalid category ID");
        }

        const categoryExists = await Category.findById(updateFields.category);
        if (!categoryExists) {
            throw new ApiError(404, "Category not found!");
        }
    }

     // Keep a copy of existing images
    const oldImages = [...product.images]
    const uploadedImages = []

    
    try {
        // Upload new images if provided
        if (req.files && req.files.length > 0) {
          for (const file of req.files) {
            const result = await uploadToCloudinary(file.buffer)

            uploadedImages.push({
                url: result.secure_url,
                publicId: result.public_id,
            })
          }
          
          product.images = uploadedImages; // Replace old images with new images
        }

        
        Object.assign(product, updateFields); // Apply other product updates

       
        await product.save();  // Save changes to MongoDB

    } catch (error) {
        
        await Promise.allSettled(
        uploadedImages.map((image) =>
            cloudinary.uploader.destroy(image.publicId)
        )
        );

        throw error;
    }

    // Delete old Cloudinary images only after successful database update
    if (uploadedImages.length > 0 && oldImages.length > 0) {
        await Promise.allSettled(
        oldImages.map((image) =>
            cloudinary.uploader.destroy(image.publicId)
        )
        );
    }

    return res.status(200).json(
        new ApiResponse(200, "Product updated successfully", product)
    )
})

const deleteProduct = AsyncHandler (async (req, res) => {

    const {productId} = req.params

    if (!mongoose.isValidObjectId(productId)) 
    {
        throw new ApiError(400, "Invalid product ID");
    }

    const product = await Product.findByIdAndUpdate(
        productId,
        { $set: { isActive: false } 
        },
        { 
            returnDocument: "after" 
        }
    );

    if (!product)
    {
        throw new ApiError(404, "Product not found!")
    }

    res.status(200)
    .json(
        new ApiResponse(200, "Product deleted successfully", product)
    )
})

const permanentDeleteProduct = AsyncHandler(async (req, res) => {
    const { productId } = req.params;

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
        throw new ApiError(400, "Invalid product ID");
    }

    const product = await Product.findById(productId)

    if (!product) {
        throw new ApiError(404, "Product not found!")
    }

    // Delete product images from Cloudinary
    const deletionResults = await Promise.allSettled(
        product.images.map((image) =>
            cloudinary.uploader.destroy(image.publicId)
        )
    );

    // Permanently delete product from MongoDB
    await Product.findByIdAndDelete(productId);

    return res.status(200).json(
        new ApiResponse(
            200,
            "Product permanently deleted successfully",
            {
                product,
                cloudinaryImagesDeleted: deletionResults.filter(
                    (result) => result.status === "fulfilled"
                ).length,
                cloudinaryImagesFailed: deletionResults.filter(
                    (result) => result.status === "rejected"
                ).length
            }
        )
    )
})

export {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getRelatedProducts,
    permanentDeleteProduct
}