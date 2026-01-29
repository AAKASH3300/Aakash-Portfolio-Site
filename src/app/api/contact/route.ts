import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const body = contactFormSchema.parse(json);

    // Verify ReCaptcha
    if (body.recaptchaToken) {
        const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${body.recaptchaToken}`;
        const recaptchaRes = await fetch(verifyUrl, { method: "POST" });
        const recaptchaJson = await recaptchaRes.json();

        if (!recaptchaJson.success) {
             return NextResponse.json(
                { message: "ReCaptcha verification failed." },
                { status: 400 }
            );
        }
    } else {
         // Optionally enforce token presence
         // return NextResponse.json({ message: "ReCaptcha token missing." }, { status: 400 });
         console.warn("ReCaptcha token missing in request (dev mode allowable if intended)");
    }

    // Mock Email Submission
    // console.log("Contact Form Submitted:", body);

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Here you would integrate EmailJS, Resend, or Nodemailer
    // await sendEmail(body);

    return NextResponse.json(
      { message: "Message sent successfully!" },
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
