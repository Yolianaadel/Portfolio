import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EducationService, Education } from '../../core/services/education.service';

@Component({
  selector: 'app-manage-education',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="head-row">
      <div>
        <h1 class="page-title">Education (Education / Experience)</h1>
        <p class="page-subtitle">Manage your timeline entries</p>
      </div>
      <button class="btn btn-primary" (click)="openNew()">+ New Entry</button>
    </div>

    <div class="card">
      <table>
        <thead><tr><th>Degree / Role</th><th>Institution</th><th>Type</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let e of items()">
            <td>{{ e.degree }}</td>
            <td>{{ e.institution }}</td>
            <td><span class="badge">{{ e.type }}</span></td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="edit(e)">Edit</button>
              <button class="btn btn-danger btn-sm" (click)="remove(e)">Delete</button>
            </td>
          </tr>
          <tr *ngIf="!items().length"><td colspan="4" class="empty">No entries yet.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="modal-backdrop" *ngIf="showForm()" (click)="close()">
      <div class="card modal" (click)="$event.stopPropagation()">
        <h3>{{ editingId() ? 'Edit Entry' : 'New Entry' }}</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <div class="form-group">
            <label>Type</label>
            <select class="form-control" formControlName="type">
              <option value="education">Education</option>
              <option value="experience">Experience</option>
              <option value="certificate">Certificate</option>
            </select>
          </div>
          <div class="form-group">
            <label>Institution / Company</label>
            <input class="form-control" formControlName="institution" />
          </div>
          <div class="form-group">
            <label>Degree / Role Title</label>
            <input class="form-control" formControlName="degree" />
          </div>
          <div class="form-group">
            <label>Field of Study</label>
            <input class="form-control" formControlName="fieldOfStudy" />
          </div>
          <div class="two-col">
            <div class="form-group">
              <label>Start Date</label>
              <input type="date" class="form-control" formControlName="startDate" />
            </div>
            <div class="form-group">
              <label>End Date (leave empty if ongoing)</label>
              <input type="date" class="form-control" formControlName="endDate" />
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" rows="3" formControlName="description"></textarea>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" (click)="close()">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Saving…' : 'Save' }}</button>
          </div>
        </form>
      </div>
    </div>
  `,
    styleUrl: './manage-education.component.css',

})
export class ManageEducationComponent implements OnInit {
  items = signal<Education[]>([]);
  showForm = signal(false);
  saving = signal(false);
  editingId = signal<string | null>(null);

  form!: FormGroup;

  constructor(private fb: FormBuilder, private educationService: EducationService) {
    this.form = this.fb.group({
      type: ['education'],
      institution: ['', Validators.required],
      degree: ['', Validators.required],
      fieldOfStudy: [''],
      startDate: ['', Validators.required],
      endDate: [''],
      description: [''],
    });
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.educationService.getAll().subscribe({ next: (data) => this.items.set(data) });
  }

  openNew(): void {
    this.form.reset({ type: 'education', institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', description: '' });
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(e: Education): void {
    this.form.patchValue({ ...e, startDate: e.startDate?.slice(0, 10), endDate: e.endDate?.slice(0, 10) });
    this.editingId.set(e._id!);
    this.showForm.set(true);
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const id = this.editingId();
    const req = id ? this.educationService.update(id, this.form.value) : this.educationService.create(this.form.value);
    req.subscribe({
      next: () => { this.saving.set(false); this.close(); this.load(); },
      error: () => this.saving.set(false),
    });
  }

  remove(e: Education): void {
    if (!confirm(`Delete "${e.degree}"?`)) return;
    this.educationService.delete(e._id!).subscribe({ next: () => this.load() });
  }

  close(): void { this.showForm.set(false); }
}
