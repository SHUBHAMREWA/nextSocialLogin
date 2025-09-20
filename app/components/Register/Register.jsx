
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name] : e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
     
    let name = formData.name ;
    let email = formData.email ;
    let password = formData.password ; 
    let address  = formData.address ;

        
        try {              
         let res = await fetch("/api/userexits" , {
            method : "post" , 
            headers: {
                      "Content-Type": "application/json"
                    },
             body : JSON.stringify({
                   name, 
                   email , 
                   password , 
                   address
             })       
         })  

         let data = await res.json()  

         console.log("data from checkUser api" , data)

        if(!data.exits){ 
           
                let res = await fetch("/api/userexits" , {
                          method : "post" , 
                          headers: {
                                    "Content-Type": "application/json"
                                  },
             body : JSON.stringify({
                   name, 
                   email , 
                   password , 
                   address
             })       
         })  

       let data = await res.json()

        if(data.success){
            alert("user created successfuly")
        }

         console.log("resgiter response" , data)  

        }
        else{
            alert("user already Exits")
        }

       
          
        } catch (error) {
            console.log("register error" ,error)
        }
      
     
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-500 to-teal-600 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Register</h1>
        
        <form onSubmit={handleSubmit} className="space-y-5 text-black font-sans">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
              placeholder="Enter your password"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
              placeholder="Enter your address"
              rows="3"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold py-2 rounded-lg hover:opacity-90 transition duration-200"
          >
            Register
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-green-500 hover:underline font-medium">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
