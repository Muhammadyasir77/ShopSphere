import { AsyncHandler } from "../middlewares/AsyncHandler.middleware.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { uploadToCloudinary } from "../utils/FileUploads.js";

const uploadProductImage = AsyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Please select an image to upload");
  }

  const result = await uploadToCloudinary(req.file.buffer);

  return res.status(201).json(
    new ApiResponse(201, "Product image uploaded successfully", {
      url: result.secure_url,
      publicId: result.public_id,
    })
  );
});

export { uploadProductImage }