import { model, Schema } from "mongoose";

const carsSchema = new Schema({
    name: { type: String, required: true, unique: true },
    type: { type: String},
    isNew: { type: Boolean, required: true},
    description: { type: String }
}, {
    versionKey: false,
    timestamps: true
});

export default model('Cars', carsSchema);
