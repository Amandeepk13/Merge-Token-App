/**
 * Database Operations Layer
 * 
 * Centralized data access Layer
 * 
 */


/**
 * imports
 */
import { MergeTokenRepository } from "../models/MergeTokenRepository";



/**
 * Database Operations
 */
export const dbOperations = {

  /**
   * Fetch all repositories
   */
  async getAllApplications() {

    try {

      return await MergeTokenRepository.find({
        entityType: "repository"
      });

    } catch (err){
      console.error("Error while fetching:", err)
      throw err
    }

  },

  /**
   * Retrieve repository by name
   */
  async getApplicationByName(name) {

   try{

    return await MergeTokenRepository.findOne({
      entityType: "repository",
      name: { $regex: new RegExp(`^${name}$`, 'i') }
    });

   } catch (err){
    console.error("Error while fetching repository:", err);
    throw err;
   }
      
  },

  /**
   * Creates a new repository doc
   */
  async createApplication(appData) {

    try{
      return await MergeTokenRepository.create({
        entityType: "repository",
        ...appData

      });

    } catch(err){
       console.error("Error while creating: ", err)
       throw err
    }
  },

  /**
   * Update Repository State
   */
  async updateApplicationData(application, requestingUserEmail) {

    try{
      /**
       * selection criteria
       */
      let query = {
        entityType: "repository",
        name : application.name
      };
      let updateData = {
        merged: application.merged,
        mergedBy: application.mergedBy,
        mergedByEmail: application.mergedByEmail,
        mergedAt: application.mergedAt,
        status: application.status

      }

      /**
       * Token Acquisition Flow
       * 
       * - only succeeds if repository 
       *   is currently unlocked
       * - prevent race conditions where 
       *   multiple users attempt to acquire
       *   the same token simultaneously
       * 
       */
      if( application.merged){
         
        query.merged = false;
        
      } else {
        /**
         * Token Release Flow
         * 
         * - Only the user who currently owns
         *   the token can release it
         * - Prevents accidental release by 
         *   other users.
         * 
         */
        query.mergedByEmail = requestingUserEmail; 
  
      }

      const updatedDoc = await MergeTokenRepository.findOneAndUpdate(
        
        query,
        { $set: updateData },
        {
          returnNewDocument : true
        }
      )
      
      if(!updatedDoc){
        const error = new Error("Condition Check Failed");
        throw error;
      }
      return updatedDoc;

    } catch(err){
      console.error("Error while saving reposiotry: ", err)
      throw err
    }
  },

  /**
   * Check Admin User
   */
  async getAdminUsers(email) {

    try {

      return await MergeTokenRepository.findOne({
        entityType: "admin",
        email
      }) 

    } catch(err){
      console.error("Error while finding admin: ", err)
      throw err
    }
  }
};
