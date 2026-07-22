/**
 * Database Operations Layer
 * 
 * Centralized data access Layer
 * 
 */


/**
 * imports
 */
import { Repository } from "../domain/entities/Repository";
import { RepositoryClass } from "../domain/abstraction/RepositoryClass";
import { MergeTokenRepository } from "../models/MergeTokenRepository";

export class DatabaseService extends RepositoryClass {
  
  #mapToEntity(doc) {
    if (!doc) return null;
    return new Repository({
      name: doc.name,
      type: doc.type,
      description: doc.description,
      repositoryLink: doc.repositoryLink,
      status: doc.status,
      merged: doc.merged,
      mergedBy: doc.mergedBy,
      mergedByEmail: doc.mergedByEmail,
      mergedAt: doc.mergedAt
    });
  }
  async getAll() {
    try {
      const docs = await MergeTokenRepository.find({
        entityType: "repository"
      });
      
      return docs.map((doc) => this.#mapToEntity(doc));
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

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
      
  }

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
  }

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
  }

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
export const dbOperations = new DatabaseService();