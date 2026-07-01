/**
 * MongoDB Connection Plugin 
 * 
 * Initializes a MongoDB connection when the Nitro server starts.
 *  
 */

/** 
 * Imports 
 */
import dns from "node:dns";
import mongoose from "mongoose";

/**
 * Configure dns resolver
 * - used public dns server for resolution lookup of srv connection strings
 */
dns.setServers(["8.8.8.8", "1.1.1.1"]);

/**
 * Nitro Plugin
 */
export default defineNitroPlugin(async () => {

  /**
   * Use Runtime Configuration
   */
  const config = useRuntimeConfig();

  try {

    /**
     * Create mongodb connection
     */
    await mongoose.connect(
      `${config.dburl}/${config.dbname}`
    );

    console.log("MongoDB Connected");

  } catch (err) {
    
    console.error("MongoDB connection failed: ",err);

  }

});