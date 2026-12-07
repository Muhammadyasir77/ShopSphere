import mongoose from "mongoose";
import slugify from "slugify"

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique : true,
            lowercase: true,
            trim: true,
            minlength: 2,
            maxlength: 50
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true
        },
        description: {
            type: String,
            trim: true,
            maxlength: 300,
            default: ""
        },
        isActive: {
           type: Boolean,
           default: true,
        },
    },
    { timestamps: true }
);

categorySchema.pre("save", function() {

    if (this.isModified("name"))
    {
      this.slug = slugify(this.name, { lower: true, strict: true });
    }
});

export const Category = mongoose.model("Category", categorySchema);