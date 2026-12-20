"use server";

import { services } from "../services/catalog";
import { notifyEnquiry } from "./enquiryMail";

export async function submitEnquiry(form: FormData) {
  return notifyEnquiry(form, services.map(({ title }) => title));
}
