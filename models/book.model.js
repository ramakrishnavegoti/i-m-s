const mongoose = require("mongoose");
const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    minlength: [2, "Book name must be at least 2 characters long"],
    maxlength: [100, "Book name must be at most 100 characters long"],
  },                            
  countInStock: {
    type: Number,
    required: [true, "Count in stock is required"],
    min: [0, "Count in stock must be at least 0"],
    max: [1000, "Count in stock must be at most 1000"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [1, "Price must be at least 1$"],
    max: [1000, "Price must be at most 1000$"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: "",
    validate: {
      validator: function (v) {
        if (!v) return true; // Allow empty string
        return /^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(v);
      },
      message: (props) => `${props.value} is not a valid image URL!`,
    },
  },
});
bookSchema.virtual("id").get(function () {
  return this._id.toHexString();
});
bookSchema.set("toJSON", {
  virtuals: true,
});
module.exports = mongoose.model("books", bookSchema);
