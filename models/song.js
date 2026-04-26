import mongoose from "mongoose";
const songSchema = new mongoose.Schema({
    title: { type: String, required: true},
    audio: { type: String, required: true},
    cover: { type: String, required: true},
    likes: { type: Number, default: 0},
    plays: { type: Number, default: 0}
});
export default mongoose.model("song", songSchema);