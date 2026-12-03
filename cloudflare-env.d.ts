declare namespace Cloudflare {
  interface Env {
    RESEND_API_KEY?: string;
    MAIL_FROM?: string;
    SITE_PUBLIC_URL?: string;
    SITE_INDEXABLE?: string;
    DB?: D1Database;
    BUCKET?: R2Bucket;
  }
}
