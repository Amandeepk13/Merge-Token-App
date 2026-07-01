/**
 * Admin Model 
 * 
 * It defines the schema for administrator users. 
 */

/**
 * imports
 */
import mongoose from "mongoose";


/**
 * Admin Schema
 */
const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique:true }
})

/**
 * Admin Model
 */
export const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema)