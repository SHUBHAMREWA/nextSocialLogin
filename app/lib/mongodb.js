

import mongoose from "mongoose"; 
 
let isConnected = false; // Track connection status

// ▒▒▒▒▒▒ Connect MongoDB
  export const connectMongoDB = async ()=>{

     if (isConnected) {
                console.log("MongoDB already connected");
                return;
  }
         
            try{  
                const db =   await mongoose.connect(process.env.MONGO_URI  , 
                            {
                            dbName: "newData", // Optional: specify DB name
                            useNewUrlParser: true,
                            useUnifiedTopology: true,
                            } 
                                                    )

                  isConnected = db.connections[0].readyState === 1;
                   console.log("mongo connect successfuly")
                 
            }
            catch(error){ 
                console.log("connection Erorr" , error) ;                 
            }
        
}



// ▒▒▒▒▒▒ Disconnect MongoDB
export const disconnectMongoDB = async()=>{

    try{
        await mongoose.disconnect()  ;
        console.log("mongo disconnect successfuly") ;

    }
    catch(error){
        console.log("mongoDB disconnect Error" , error)            
    } 

     
}