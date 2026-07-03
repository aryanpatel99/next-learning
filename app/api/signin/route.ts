import { connectDB } from "@/lib/db";
import bcrypt from "bcrypt"
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"

export async function POST(req: NextRequest) {
    try{
        await connectDB()
        // get details
        const body = await req.json().catch(() => ({}));
        const email = body.email;
        const password = body.password ? String(body.password) : null;

        // validation
        if(!email || !password){
            return NextResponse.json({
                message:"Email and password are required",
            },{status:400})
        }
    

        // find user
        const user = await User.findOne({email})
        if(!user){
            return NextResponse.json({
                message:"User not found",
            },{status:400})
        }

        // validate password
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if(!isPasswordValid){
            return NextResponse.json({
                message:"Invalid password",
            },{status:400})
        }

        // create and provide the token 
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET!,
            {expiresIn:"7d"}
        )

        
        const response = NextResponse.json({
            message:"User logged in"
        })


        response.cookies.set("token", token,{
            httpOnly: true,
            secure:true,
            sameSite:"strict",
            maxAge:7 * 24 * 60 * 60 // 7 days
        })

        return response

    }catch(error){
        console.error("Signin error:", error);
        return NextResponse.json({
            message:"Internal server error",
        },{status:500})
    }
}