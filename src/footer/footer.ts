import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-footer',
  imports: [ReactiveFormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  private readonly formBuilder = inject(FormBuilder);

  readonly contactForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[+]?[\d\s()-]{7,20}$/),
      ],
    ],
    email: ['', [Validators.required, Validators.email]],
    description: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  isSending = false;
  isSent = false;
  errorMessage = '';

  async sendEmail(): Promise<void> {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending = true;
    this.isSent = false;
    this.errorMessage = '';

    const values = this.contactForm.getRawValue();
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('phone', values.phone);
    formData.append('email', values.email);
    formData.append('description', values.description);
    formData.append('_subject', 'New therapy session request');
    formData.append('_template', 'box');
    formData.append('_captcha', 'false');
    formData.append('_replyto', values.email);
    formData.append(
      '_autoresponse',
      `Thank you for reaching out, ${values.name}. Your message has been received. Within 24 hours, we’ll reach out to you to arrange a safe and comfortable first conversation.\n\nA gentle reminder: “You don’t have to have everything figured out to take the first step.”`,
    );

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/hello@venoriahealthcare.com',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
        },
      );

      if (!response.ok) {
        throw new Error(`Email service returned status ${response.status}.`);
      }

      const result = (await response.json()) as {
        success?: string;
        message?: string;
      };

      if (result.success !== 'true') {
        throw new Error(result.message || 'The email service did not accept the request.');
      }

      this.isSent = true;
      this.contactForm.reset();
    } catch (error) {
      this.errorMessage =
        error instanceof Error
          ? `We couldn't send your message. ${error.message}`
          : "We couldn't send your message. Please try again.";
    } finally {
      this.isSending = false;
    }
  }

  clearForm(): void {
    this.contactForm.reset();
    this.isSent = false;
    this.errorMessage = '';
  }
}
