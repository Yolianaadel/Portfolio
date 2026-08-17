import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AboutService } from '../../core/services/about.service';
import { UploadService } from '../../core/services/upload.service';

@Component({
  selector: 'app-manage-about',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h1 class="page-title">About Info</h1>
    <p class="page-subtitle">This powers the hero section and about page</p>

    <div class="alert alert-success" *ngIf="saved()">Saved successfully!</div>

    <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="two-col">
        <div class="form-group">
          <label>Full Name</label>
          <input class="form-control" formControlName="fullName" />
        </div>
        <div class="form-group">
          <label>Title / Role</label>
          <input class="form-control" formControlName="title" placeholder="Full Stack Developer" />
        </div>
      </div>

      <div class="form-group">
        <label>Bio</label>
        <textarea class="form-control" rows="4" formControlName="bio"></textarea>
      </div>

      <div class="two-col">
        <div class="form-group">
          <label>Email</label>
          <input class="form-control" formControlName="email" />
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input class="form-control" formControlName="phone" />
        </div>
      </div>

      <div class="two-col">
        <div class="form-group">
          <label>Location</label>
          <input class="form-control" formControlName="location" />
        </div>
        <div class="form-group">
          <label>Profile Image</label>
          <div class="upload-box">
            <img *ngIf="form.value.profileImage" [src]="form.value.profileImage" class="preview" alt="preview" />
            <input type="file" accept="image/*" (change)="onImageSelected($event)" />
            <small *ngIf="uploadingImage()">Uploading…</small>
            <small class="alert alert-error" *ngIf="uploadError()">{{ uploadError() }}</small>
          </div>
        </div>
      </div>

<div class="form-group">
        <label>CV File URL</label>
        <input class="form-control" formControlName="cvFile" />
      </div>

      <h3 class="sub-heading">Social Links</h3>
      <div class="two-col" formGroupName="socialLinks">
        <div class="form-group">
          <label>GitHub</label>
          <input class="form-control" formControlName="github" />
        </div>
        <div class="form-group">
          <label>LinkedIn</label>
          <input class="form-control" formControlName="linkedin" />
        </div>
      </div>
      <div class="two-col" formGroupName="socialLinks">
        <div class="form-group">
          <label>Twitter</label>
          <input class="form-control" formControlName="twitter" />
        </div>
        <div class="form-group">
          <label>Website</label>
          <input class="form-control" formControlName="website" />
        </div>
      </div>

      <button class="btn btn-primary" type="submit" [disabled]="form.invalid || saving()">
        {{ saving() ? 'Saving…' : 'Save Changes' }}
      </button>
    </form>
  `,
  styleUrl: './manage-about.component.css',

})
export class ManageAboutComponent implements OnInit {
  saving = signal(false);
  saved = signal(false);
  uploadingImage = signal(false);
  uploadError = signal('');

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private aboutService: AboutService,
    private uploadService: UploadService
  ) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      title: ['', Validators.required],
      bio: ['', Validators.required],
      email: [''],
      phone: [''],
      location: [''],
      profileImage: [''],
      cvFile: [''],
      socialLinks: this.fb.group({
        github: [''],
        linkedin: [''],
        twitter: [''],
        facebook: [''],
        website: [''],
      }),
    });
  }

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe({
      next: (data) => {
        if (data) this.form.patchValue(data);
      },
    });
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploadingImage.set(true);
    this.uploadError.set('');
    this.uploadService.upload(file).subscribe({
      next: (res) => { this.form.patchValue({ profileImage: res.url }); this.uploadingImage.set(false); },
      error: (err) => { this.uploadError.set(err?.error?.message || 'Upload failed'); this.uploadingImage.set(false); },
    });
  }


  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.saved.set(false);
    this.aboutService.saveAbout(this.form.value).subscribe({
      next: () => { this.saving.set(false); this.saved.set(true); },
      error: () => this.saving.set(false),
    });
  }
}
