export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<ContactFormData>;

export type ContactFormMessages = {
  nameRequired: string;
  emailInvalid: string;
  subjectRequired: string;
  messageRequired: string;
};

// Same pattern zod 3 used for z.string().email(), so validation behaves as before.
const EMAIL_RE =
  /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i;

/** Returns one message per invalid field; an empty object means the form is valid. */
export function validateContactForm(
  data: ContactFormData,
  msgs: ContactFormMessages,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (data.name.length < 1) errors.name = msgs.nameRequired;
  if (!EMAIL_RE.test(data.email)) errors.email = msgs.emailInvalid;
  if (data.subject.length < 1) errors.subject = msgs.subjectRequired;
  if (data.message.length < 1) errors.message = msgs.messageRequired;
  return errors;
}
