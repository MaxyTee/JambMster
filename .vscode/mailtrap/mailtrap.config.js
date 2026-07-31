import { MailtrapTransport } from "mailtrap";
import { Nodemailer } from "nodemailer";
import dontenv from "dotenv";

const TOKEN = "<YOUR_API_TOKEN>";

const transport = Nodemailer.createTransport(
  MailtrapTransport({
    token: TOKEN,
    sandbox: true,
    testInboxId: 4171788,
  }),
);

const sender = {
  address: "hello@example.com",
  name: "Mailtrap Test",
};
const recipients = ["mariamadebimpetairu@gmail.com"];

transport
  .sendMail({
    from: sender,
    to: recipients,
    subject: "You are awesome!",
    text: "Congrats for sending test email with Mailtrap!",
    category: "Integration Test",
  })
  .then(console.log, console.error);
