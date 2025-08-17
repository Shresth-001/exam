import { NextResponse } from "next/server";

export async function POST(request:Request) {
    const{answers}=await request.json();
    console.log({ answers });
    console.log("Reached in answer router");
    
      await new Promise((resolve) => setTimeout(resolve, 2000));
    
      return NextResponse.json({
        success: true,
        message: "Answers submitted successfully",
        data: { answers},
      }); 
}