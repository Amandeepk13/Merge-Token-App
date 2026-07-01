/**
 * Database Operations Layer
 * 
 * Centralized data access Layer
 * 
 */


/**
 * imports
 */
import { Applications } from "../models/Application";
import { Admin } from "../models/Admin";


/**
 * Database Operations
 */
export const dbOperations = {

  /**
   * Fetch all repositories
   */
  async getAllApplications() {

    try {

      return await Applications.find();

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

    return await Applications.findOne({name: { $regex: new RegExp(`^${name}$`, 'i') }});

   } catch (err){
    console.error("Error while fetching repository:", err);
    throw err;
   }
      
  },

  /**
   * Creates a repository doc
   */
  async createApplication(appData) {

    try{
      const newApp = new Applications(appData);
      return await newApp.save();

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

      const updatedDoc = await Applications.findOneAndUpdate(
        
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

      return await Admin.findOne({email}) 

    } catch(err){
      console.error("Error while finding admin: ", err)
      throw err
    }
  }
};
