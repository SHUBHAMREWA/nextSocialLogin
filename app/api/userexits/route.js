
import { connetMongoDB } from "@/app/lib/mongodb"; 
import { User } from "@/app/lib/models/user"; 
import { NextResponse } from "next/server";


export const POST = async(req)=>{   
        
      let {email}  =  await req.json() ; 

      console.log("check user email, " , email)
      
        try {                
               await connetMongoDB() ; 

               let checkUser = await User.find({email : email}) ;   

               console.log("check extis user on beckend" , checkUser) ;  
               
            if(checkUser.length > 0){ 
                 return NextResponse.json({
                message : "user already Exits" , 
                exits : true
             })  
            }
            else{
               return NextResponse.json({
                message : "user not Exits" , 
                exits : false
             })  
            }
              

        } catch (error) { 
            console.log("user exits check Error" ,error) ; 
          return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
            
        }
      
}