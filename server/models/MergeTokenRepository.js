/** 
 * MergeTokenRepository Model 
 * 
 * It replicate the Single Table Design as Single Collection
 * - defines the schema for both the repository and admin documents stored in MongoDB. 
 *  
 */ 


/** 
 * Imports 
 */
import mongoose from "mongoose";


/**
 * MergeTokenRepository Schema
 */
const mergeTokenSchema = new mongoose.Schema({
  entityType: { type: String, enum: ["repository","admin"]},

  /**
   * Repository Fields
   */
  name: String,
  status: { type: String, default: "Available" },
  type: { type: String, default: "Applications" },
  merged: { type: Boolean, default: false },
  mergedBy: { type: String, default: null},
  mergedByEmail: { type: String, default: null},
  mergedAt: { type: Date, default: null},
  description: String, 
  repositoryLink: String,

  /**
   * Admin Fields
   */
  admin: String
})


/**
 * MergeTokenRepository Model
 */
export const MergeTokenRepository = mongoose.models.MergeTokenRepository || mongoose.model("MergeTokenRepository", mergeTokenSchema)