const mongoose = require("mongoose");

const superheroSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre del superhéroe es requerido"],
      trim: true,
    },
    realName: {
      type: String,
      trim: true,
      default: null,
    },
    year: {
      type: Number,
      required: [true, "El año de aparición es requerido"],
      min: [1900, "El año debe ser mayor a 1900"],
    },
    house: {
      type: String,
      required: [true, "La casa (marvel/dc) es requerida"],
      enum: {
        values: ["marvel", "dc"],
        message: "La casa debe ser 'marvel' o 'dc'",
      },
      lowercase: true,
    },
    bio: {
      type: String,
      required: [true, "La biografía es requerida"],
      trim: true,
    },
    equipment: {
      type: [String],
      default: [],
    },
    images: {
      type: [String],
      validate: {
        validator: (arr) => arr.length >= 1,
        message: "Debe tener al menos una imagen",
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Superhero", superheroSchema, "superheroes");
