import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section id="contact" class="section alt-bg">
      <div class="container">
        <h2 class="section-title">Contact Me</h2>
        <p class="section-subtitle">Have a project in mind? Let's talk.</p>

        <div class="contact-wrap">
          <form class="card contact-form" [formGroup]="form" (ngSubmit)="submit()">
            <div class="alert alert-success" *ngIf="success()">Message sent successfully! I'll get back to you soon.</div>
            <div class="alert alert-error" *ngIf="error()">{{ error() }}</div>

            <div class="form-group">
              <label>Name</label>
              <input class="form-control" formControlName="name" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input class="form-control" type="email" formControlName="email" />
            </div>
            <div class="form-group">
              <label>Subject</label>
              <input class="form-control" formControlName="subject" />
            </div>
            <div class="form-group">
              <label>Message</label>
              <textarea class="form-control" rows="5" formControlName="message"></textarea>
            </div>
            <button class="btn btn-primary" type="submit" [disabled]="form.invalid || sending()">
              {{ sending() ? 'Sending…' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
  styleUrl: './contact.component.css',

})
export class ContactComponent {
  sending = signal(false);
  success = signal(false);
  error = signal('');

  form!: FormGroup;

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: [''],
      message: ['', Validators.required],
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.sending.set(true);
    this.success.set(false);
    this.error.set('');

    this.contactService.send(this.form.value).subscribe({
      next: () => {
        this.success.set(true);
        this.sending.set(false);
        this.form.reset({ name: '', email: '', subject: '', message: '' });
      },
      error: (err) => {
        this.error.set(err?.error?.message || 'Something went wrong. Please try again.');
        this.sending.set(false);
      },
    });
  }
}
