/** 
 * Application Model 
 * 
 * It defines the schema for repository documents stored in MongoDB. 
 *  
 */ 


/** 
 * Imports 
 */
import mongoose from "mongoose";


/**
 * Application Schema
 */
const applicationSchema = new mongoose.Schema({
  name: String,
  status: { type: String, default: "Available" },
  type: { type: String, default: "Applications" },
  merged: { type: Boolean, default: false },
  mergedBy: { type: String, default: null},
  mergedByEmail: { type: String, default: null},
  mergedAt: { type: Date, default: null},
  description: String, 
  repositoryLink: String,
})


/**
 * Application Model
 */
export const Applications = mongoose.models.Applications || mongoose.model("Applications", applicationSchema)