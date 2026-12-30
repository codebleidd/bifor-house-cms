declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PAYLOAD_SECRET: string
      DATABASE_URL: string
      NEXT_PUBLIC_SERVER_URL: string
      VERCEL_PROJECT_PRODUCTION_URL: string
      RESEND_API_KEY?: string
      /** Sender. Its domain must be verified in Resend. */
      EMAIL_FROM?: string
      /** Inbox that receives Booking Requests. */
      BOOKING_EMAIL_TO?: string
      /** Alerts about Booking Requests. Skipped unless both are set. */
      TELEGRAM_BOT_TOKEN?: string
      /** A private chat or a group the bot belongs to. */
      TELEGRAM_CHAT_ID?: string
      /** Read when pages are built, like the ID below. */
      UMAMI_SCRIPT_URL?: string
      UMAMI_WEBSITE_ID?: string
    }
  }

  interface Window {
    /** Present only when analytics are configured and not blocked by the browser. */
    umami?: { track: (event: string) => void }
  }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {}
