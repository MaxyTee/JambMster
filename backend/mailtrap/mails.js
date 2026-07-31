import dotenv from "dotenv";
import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplate.js";
import { transporter } from "./mail.config.js";

dotenv.config();

export const sendVerificationEmail = async (email, verificationToken, name) => {
  const recipient = email;
  try {
    const mailOptions = {
      from: `Jamb Master <${process.env.EMAIL_USER}>`,
      to: recipient,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE({ verificationToken, name }),
      category: "Email Verification",
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log("Error:", error);
      } else {
        console.log("Email Sent:", info.response);
      }
    });

    console.log("Email sent successfully");
  } catch (error) {
    console.log(`Error Sending verification email: ${error}`);
    throw new Error(`Error Sending verification email: ${error}`);
  }
};
