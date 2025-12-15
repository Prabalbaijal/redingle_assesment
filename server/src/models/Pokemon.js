import mongoose from "mongoose";

const PokemonSchema = new mongoose.Schema({
  pokemonId: Number,
  name: { type: String, index: true },
  height: Number,
  weight: Number,
  types: [String],
  abilities: [String],
  stats: {
    hp: Number,
    attack: Number,
    defense: Number,
    speed: Number
  }
}, { timestamps: true });

export default mongoose.model("Pokemon", PokemonSchema);
