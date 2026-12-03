import { env } from "cloudflare:workers";
import { createContactHandler } from "../../../lib/contact-handler.mjs";
const contact = createContactHandler();
export async function POST(request: Request) {
  return contact(request, { RESEND_API_KEY: env.RESEND_API_KEY, MAIL_FROM: env.MAIL_FROM });
}
