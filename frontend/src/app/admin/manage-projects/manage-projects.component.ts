import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectService, Project } from '../../core/services/project.service';
import { UploadService } from '../../core/services/upload.service';

@Component({
  selector: 'app-manage-projects',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="head-row">
      <div>
        <h1 class="page-title">Projects</h1>
        <p class="page-subtitle">Manage the projects shown on your portfolio</p>
      </div>
      <button class="btn btn-primary" (click)="openNew()">+ New Project</button>
    </div>

    <div class="card">
      <table>
        <thead>
          <tr><th>Title</th><th>Featured</th><th>Tech</th><th></th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of projects()">
            <td>{{ p.title }}</td>
            <td><span class="badge" *ngIf="p.featured">Yes</span></td>
            <td>{{ p.technologies.join(', ') }}</td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="edit(p)">Edit</button>
              <button class="btn btn-danger btn-sm" (click)="remove(p)">Delete</button>
            </td>
          </tr>
          <tr *ngIf="!projects().length"><td colspan="4" class="empty">No projects yet.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="modal-backdrop" *ngIf="showForm()" (click)="close()">
      <div class="card modal" (click)="$event.stopPropagation()">
        <h3>{{ editingId() ? 'Edit Project' : 'New Project' }}</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <div class="form-group">
            <label>Title</label>
            <input class="form-control" formControlName="title" />
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" rows="3" formControlName="description"></textarea>
          </div>
          <div class="form-group">
            <label>Project Image</label>
            <div class="upload-box">
              <img *ngIf="form.value.image" [src]="form.value.image" class="preview" alt="preview" />
              <input type="file" accept="image/*" (change)="onImageSelected($event)" />
              <small *ngIf="uploadingImage()">Uploading…</small>
              <small class="alert alert-error" *ngIf="uploadError()">{{ uploadError() }}</small>
            </div>
          </div>
          <div class="form-group">
            <label>Technologies (comma separated)</label>
            <input class="form-control" formControlName="technologies" />
          </div>
          <div class="two-col">
            <div class="form-group">
              <label>GitHub Link</label>
              <input class="form-control" formControlName="githubLink" />
            </div>
            <div class="form-group">
              <label>Live Link</label>
              <input class="form-control" formControlName="liveLink" />
            </div>
          </div>
          <div class="form-group checkbox-row">
            <label><input type="checkbox" formControlName="featured" /> Featured Project</label>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" (click)="close()">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Saving…' : 'Save' }}</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrl: './manage-projects.component.css',

})
export class ManageProjectsComponent implements OnInit {
  projects = signal<Project[]>([]);
  showForm = signal(false);
  saving = signal(false);
  editingId = signal<string | null>(null);
  uploadingImage = signal(false);
  uploadError = signal('');

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private uploadService: UploadService
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      image: [''],
      technologies: [''],
      githubLink: [''],
      liveLink: [''],
      featured: [false],
    });
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.projectService.getAll().subscribe({ next: (data) => this.projects.set(data) });
  }

  openNew(): void {
    this.form.reset({ title: '', description: '', image: '', technologies: '', githubLink: '', liveLink: '', featured: false });
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(p: Project): void {
    this.form.patchValue({ ...p, technologies: p.technologies.join(', ') });
    this.editingId.set(p._id!);
    this.showForm.set(true);
  }

  onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploadingImage.set(true);
    this.uploadError.set('');
    this.uploadService.upload(file).subscribe({
      next: (res) => { this.form.patchValue({ image: res.url }); this.uploadingImage.set(false); },
      error: (err) => { this.uploadError.set(err?.error?.message || 'Upload failed'); this.uploadingImage.set(false); },
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const payload: Project = {
      ...this.form.value,
      technologies: (this.form.value.technologies as string).split(',').map((t) => t.trim()).filter(Boolean),
    };
    const id = this.editingId();
    const req = id ? this.projectService.update(id, payload) : this.projectService.create(payload);
    req.subscribe({
      next: () => { this.saving.set(false); this.close(); this.load(); },
      error: () => this.saving.set(false),
    });
  }

  remove(p: Project): void {
    if (!confirm(`Delete "${p.title}"?`)) return;
    this.projectService.delete(p._id!).subscribe({ next: () => this.load() });
  }

  close(): void { this.showForm.set(false); }
}
