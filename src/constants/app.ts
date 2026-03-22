import { COMPANY } from "../config/company";

export const getOwnerWhatsAppUrl = (message: string) =>
  `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(message)}`;

export const ADMIN_TEST_USERNAME = "urd@admin123";
export const ADMIN_TEST_PASSWORD = "urd@123";
export const ADMIN_TEST_ALIAS_EMAIL = "urd.admin123@urdinfratech.com";
export const ADMIN_TEST_SESSION_KEY = "urd_admin_test_session";

export const resolveAdminLoginEmail = (identifier: string) => {
  const normalized = identifier.trim().toLowerCase();
  if (!normalized) return "";
  if (normalized === ADMIN_TEST_USERNAME.toLowerCase()) {
    return ADMIN_TEST_ALIAS_EMAIL;
  }
  return normalized;
};

export const buildFormalOwnerMessage = (details: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) => {
  const safeName = details.name || "Not provided";
  const safeEmail = details.email || "Not provided";
  const safePhone = details.phone || "Not provided";
  const safeSubject = details.subject || "General Enquiry";
  const safeMessage = details.message || "Not provided";

  return `Dear URD Infratech Team,

I hope you are doing well.
Please find my project enquiry details below:

Name: ${safeName}
Email: ${safeEmail}
Phone: ${safePhone}
Subject: ${safeSubject}
Message: ${safeMessage}

I request a call back from the owner for further discussion.

Regards,
${safeName}`;
};
