import { createContactHandler } from "../../../lib/contact-handler.mjs";
const contact = createContactHandler();
export async function POST(request: Request) {
  return contact(request, { RESEND_API_KEY: process.env.RESEND_API_KEY, MAIL_FROM: process.env.MAIL_FROM });
}
