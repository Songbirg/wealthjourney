import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createPublishableClient } from "@/lib/supabase-publishable.server";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  surname: z.string().trim().min(1, "Surname is required").max(80),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  email: z.string().trim().email("Enter a valid email address").max(160),
  message: z.string().trim().min(1, "Message is required").max(4000),
});

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const supabase = createPublishableClient();
    const { error } = await supabase.from("contact_enquiries").insert(data);
    if (error) {
      console.error("contact enquiry insert failed", error);
      throw new Error("Your enquiry could not be saved. Please try again.");
    }
    return { ok: true as const };
  });

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(160),
});

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator(newsletterSchema)
  .handler(async ({ data }) => {
    const supabase = createPublishableClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: data.email.toLowerCase() });
    if (error && error.code !== "23505") {
      console.error("newsletter insert failed", error);
      throw new Error("Your subscription could not be saved. Please try again.");
    }
    return { ok: true as const };
  });

const ALLOWED_FILE_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const MAX_BYTES = 10 * 1024 * 1024;

const cvSchema = z.object({
  salutation: z.string().trim().max(30).optional(),
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  phone: z.string().trim().max(30).optional(),
  idNumber: z.string().trim().max(30).optional(),
  driverLicence: z.string().trim().max(30).optional(),
  fileName: z.string().trim().min(1).max(160),
  fileType: z.string().trim().min(1).max(120),
  fileBase64: z.string().min(1),
});

export const submitCvApplication = createServerFn({ method: "POST" })
  .inputValidator(cvSchema)
  .handler(async ({ data }) => {
    if (!ALLOWED_FILE_TYPES.has(data.fileType)) {
      throw new Error("Only PDF, DOC and DOCX files can be uploaded.");
    }

    const bytes = Uint8Array.from(atob(data.fileBase64), (c) => c.charCodeAt(0));
    if (bytes.byteLength > MAX_BYTES) {
      throw new Error("The CV must be smaller than 10MB.");
    }

    const safeName = data.fileName.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120);
    const path = `${crypto.randomUUID()}/${safeName}`;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: uploadError } = await supabaseAdmin.storage
      .from("cv-uploads")
      .upload(path, bytes, { contentType: data.fileType, upsert: false });

    if (uploadError) {
      console.error("cv upload failed", uploadError);
      throw new Error("Your CV could not be uploaded. Please try again.");
    }

    const supabase = createPublishableClient();
    const { error: insertError } = await supabase.from("cv_applications").insert({
      salutation: data.salutation || null,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone || null,
      id_number: data.idNumber || null,
      driver_licence: data.driverLicence || null,
      file_path: path,
      file_name: data.fileName,
    });

    if (insertError) {
      console.error("cv application insert failed", insertError);
      throw new Error("Your application could not be saved. Please try again.");
    }

    return { ok: true as const };
  });
