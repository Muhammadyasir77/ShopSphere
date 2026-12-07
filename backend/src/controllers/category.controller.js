import { Category } from "../models/category.model.js";
import {AsyncHandler} from "../middlewares/AsyncHandler.middleware.js"
import {ApiError} from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import { Product } from "../models/product.model.js";


const readCategory = AsyncHandler ( async (req, res) => {

    const {category} = req.params
    if (typeof category !== "string" || !category.trim()) 
    {
        throw new ApiError(400, "Category name is required")
    }

    const existingCategory = await Category.findOne({
        name : category.trim().toLowerCase(),
        isActive: true
    })

    if(!existingCategory)
    {
        throw new ApiError(404, "Category does not exist")
    }

    res.status(200)
    .json(
        new ApiResponse(200, "Category fetched successfully", existingCategory)
    )
})

const readAllCategories = AsyncHandler ( async (req, res) => {

    const existingCategories = await Category.find({ isActive: true }).sort({ name: 1 }) // Sort by name in ascending order

    res.status(200)
    .json(
        new ApiResponse(200, "Categories fetched successfully", existingCategories)
    )
})

const createCategory = AsyncHandler ( async (req, res) => 
{
    const {name , description} = req.body || {}

    if(typeof name !== "string" || !name.trim()) 
    {
        throw new ApiError(400, "category name is required")
    }

    if (description !== undefined && typeof description !== "string")
    {
        throw new ApiError(400, "Description must be a string")
    }

    const normalizedName = name.trim().toLowerCase()

    const existingCategory = await Category.findOne({
        name : normalizedName
    })
    if (existingCategory)
    {
        throw new ApiError(409, "this Category already exist")
    }

    const addCategory = await Category.create(
        {
            name: normalizedName,
            description: description?.trim() || ""
        }
    )

    res.status(201)
    .json(
        new ApiResponse(201, "category added successfully", addCategory)
    )
}
)

const deleteCategory = AsyncHandler (async (req, res) => {

    const {id} = req.params
    if(typeof id !== "string" || !id.trim())
    {
        throw new ApiError(400, "Category ID is required to delete it")
    }

    const existingCategory = await Category.findOne({
        _id: id,
        isActive: true,
    })
    if (!existingCategory) {
        throw new ApiError(404, "Category not found")
    }

    const productsUsingCategory = await Product.exists({
        id: existingCategory._id,
        isActive: { $ne: false } // Check for products that are not deactivated,
    })

    if (productsUsingCategory) 
    {
        throw new ApiError(
        409,"Cannot deactivate a category that has active products"
    )}

    existingCategory.isActive = false;
    await existingCategory.save();

    res.status(200)
    .json(
        new ApiResponse(200, "Category deactivated successfully",existingCategory)
    )
})

const updateCategory = AsyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body || {};

  if (name === undefined && description === undefined) {
    throw new ApiError(400, "Provide a new name or description");
  }

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    throw new ApiError(400, "Category name must not be empty");
  }

  if (description !== undefined && typeof description !== "string") {
    throw new ApiError(400, "Description must be a string");
  }

  const categoryToUpdate = await Category.findOne({
    _id: id,
    isActive: true,
  });

  if (!categoryToUpdate) {
    throw new ApiError(404, "Category to update was not found");
  }

  if (name !== undefined) {
    const normalizedName = name.trim().toLowerCase();

    const nameConflict = await Category.findOne({
      name: normalizedName,
      _id: { $ne: categoryToUpdate._id },
    });

    if (nameConflict) {
      throw new ApiError(409, "Category with this name already exists");
    }

    categoryToUpdate.name = normalizedName;
  }

  if (description !== undefined) {
    categoryToUpdate.description = description.trim();
  }

  await categoryToUpdate.save();

  res.status(200).json(
    new ApiResponse(200, "Category updated successfully", categoryToUpdate)
  );
})
export {
    createCategory,
    readCategory,
    readAllCategories,
    deleteCategory,
    updateCategory
}