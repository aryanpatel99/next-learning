import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt"
import User from "@/models/User";

export async function POST(req:NextRequest){
    try{
        await connectDB()
        const body = await req.json().catch(() => ({}));
        const name = body.name;
        const email = body.email;
        const password = body.password ? String(body.password) : null;

        //validation 
        if(!name|| !email || !password){
            return NextResponse.json({
                message:"All fields are required",
            },{status:400})
        }

        //check existing
        const existingUser = await User.findOne({email})


        if(existingUser){
            return NextResponse.json({
                message:"User already exists",
            },{status:400})
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name, email,password: hashedPassword
        })

        // Omit password from the response
        const userObject = user.toObject();
        delete userObject.password;

        return NextResponse.json({
            message:"User created successfully",
            user: userObject
        }, {status: 200})
       
    }
    catch(error){
        console.error("Signup error:", error);
        return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
    }
}