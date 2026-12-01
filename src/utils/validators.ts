export interface ContactFormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot field
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(fields: ContactFormFields): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  const name = fields.name.trim();
  const email = fields.email.trim();
  const subject = fields.subject.trim();
  const message = fields.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}
