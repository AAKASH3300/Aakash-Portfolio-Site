import { NextResponse } from "next/server";
import { resumeRequestSchema } from "@/lib/validations/resume";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = resumeRequestSchema.parse(json);

    // Verify ReCaptcha
    if (body.recaptchaToken) {
        const secretKey = process.env.RECAPTCHA_SECRET_KEY;
        if (secretKey) {
            const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${body.recaptchaToken}`;
            const recaptchaRes = await fetch(verifyUrl, { method: "POST" });
            const recaptchaJson = await recaptchaRes.json();
    
            if (!recaptchaJson.success) {
                 return NextResponse.json(
                    { message: "ReCaptcha verification failed." },
                    { status: 400 }
                );
            }
        } else {
             console.warn("RECAPTCHA_SECRET_KEY not set, skipping verification in dev/test.");
        }
    } else {
         console.warn("ReCaptcha token missing in request (dev mode allowable if intended)");
    }

    // Mock Email Submission / Resume Delivery
    // console.log("Resume Request Received:", body);

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would:
    // 1. Generate a signed URL for the PDF
    // 2. Send an email to body.email with the link or attachment
    // 3. Or return the download link directly here (less secure but easier)

    return NextResponse.json(
      { message: "Request received! Check your email for the resume." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
        return NextResponse.json(
            { message: error.message }, 
            { status: 500 }
        );
    }
    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 }
    );
  }
}
