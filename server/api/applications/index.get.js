/**
 * GET /api/applications
 * 
 * retrieves all repositories from storage
 */

/**
 * imports
 */
import { dbOperations } from "../../libs/database-service";
import { GetAllRepositories } from "~~/server/Applications/use-cases/getAllRepositories";

const getAllRepositoriesUseCase = new GetAllRepositories(dbOperations);
export default defineEventHandler(async(event) => {

  
  try{
    return await getAllRepositoriesUseCase.run();

    }
     catch(err){
      throw createError({
        statusCode: 500,
        statusMessage: "Internal Server error"
      })
    }  
})