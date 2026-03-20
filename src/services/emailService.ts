import emailjs from "emailjs-com";
import { COMPANY } from "../config/company";

type ContactFormPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type UserLoginPayload = {
  name?: string | null;
  email?: string | null;
  uid: string;
};

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_teyxvvi";
const EMAILJS_ADMIN_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID ||
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
  "template_zag9r0s";
const EMAILJS_USER_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID || "template_201sk62";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "iaAzUu971n2qnVVAN";

const hasRequiredConfig = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_ADMIN_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);

const TEST_ADMIN_EMAIL = "kumarangad91289@gmail.com";
const ADMIN_EMAIL_RECIPIENTS = `${COMPANY.email}, ${TEST_ADMIN_EMAIL}`;

export const sendContactEmails = async (formData: ContactFormPayload) => {
  if (!hasRequiredConfig) {
    return { adminSent: false, userSent: false, configured: false };
  }

  const timestamp = new Date().toLocaleString();

  await emailjs.send(
    EMAILJS_SERVICE_ID!,
    EMAILJS_ADMIN_TEMPLATE_ID!,
    {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
      time: timestamp,
      to_email: ADMIN_EMAIL_RECIPIENTS,
    },
    EMAILJS_PUBLIC_KEY!,
  );

  let userSent = false;
  if (EMAILJS_USER_TEMPLATE_ID) {
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_USER_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: formData.subject,
        },
        EMAILJS_PUBLIC_KEY!,
      );
      userSent = true;
    } catch (error) {
      console.error("User confirmation email failed:", error);
    }
  }

  return { adminSent: true, userSent, configured: true };
};

export const sendUserLoginNotification = async (userData: UserLoginPayload) => {
  if (!hasRequiredConfig) {
    return { sent: false, configured: false };
  }

  const timestamp = new Date().toLocaleString();
  await emailjs.send(
    EMAILJS_SERVICE_ID!,
    EMAILJS_ADMIN_TEMPLATE_ID!,
    {
      name: userData.name || "Google User",
      email: userData.email || "No email provided",
      phone: "N/A",
      subject: "User Login Alert",
      message: `A user signed in via Google authentication.\nUID: ${userData.uid}`,
      time: timestamp,
      to_email: ADMIN_EMAIL_RECIPIENTS,
    },
    EMAILJS_PUBLIC_KEY!,
  );

  return { sent: true, configured: true };
};
