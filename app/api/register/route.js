


import { User } from "@/app/lib/models/user";
import { NextResponse } from "next/server";
import { connetMongoDB, disconnectMongoDB } from "@/app/lib/mongodb";
import bcrypt from "bcryptjs"


export const POST = async (req) => {

    try {

        let Bodydata = await req.json();

        let { name, email, password, address } = Bodydata

        let hasspassword = await bcrypt.hash(password, 10)

        await connetMongoDB();

        let dbres = await User.create({
            name,
            email,
            password: hasspassword,
            address
        })

        return NextResponse.json({
            message: "user registered",
            user: dbres,
            success: true
        } ,
    {
        status :201  //satuts 201 when new user created in DATA base
    })


    } catch (error) {
        console.log("regiter error Backend", error) 
        return NextResponse.json({
             message : "user not registered"
        } , 
     {
        status : 500  //status 500 for internal server error
     })
    } 
}