import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SkillService, Skill } from '../../core/services/skill.service';

@Component({
  selector: 'app-manage-skills',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="head-row">
      <div>
        <h1 class="page-title">Skills</h1>
        <p class="page-subtitle">Manage the technologies you showcase</p>
      </div>
      <button class="btn btn-primary" (click)="openNew()">+ New Skill</button>
    </div>

    <div class="card">
      <table>
        <thead><tr><th>Name</th><th>Category</th><th>Level</th><th></th></tr></thead>
        <tbody>
          <tr *ngFor="let s of skills()">
            <td>{{ s.name }}</td>
            <td><span class="badge">{{ s.category }}</span></td>
            <td>{{ s.level }}%</td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="edit(s)">Edit</button>
              <button class="btn btn-danger btn-sm" (click)="remove(s)">Delete</button>
            </td>
          </tr>
          <tr *ngIf="!skills().length"><td colspan="4" class="empty">No skills yet.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="modal-backdrop" *ngIf="showForm()" (click)="close()">
      <div class="card modal" (click)="$event.stopPropagation()">
        <h3>{{ editingId() ? 'Edit Skill' : 'New Skill' }}</h3>
        <form [formGroup]="form" (ngSubmit)="save()">
          <div class="form-group">
            <label>Name</label>
            <input class="form-control" formControlName="name" />
          </div>
          <div class="form-group">
            <label>Category</label>
            <select class="form-control" formControlName="category">
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="database">Database</option>
              <option value="devops">DevOps</option>
              <option value="tools">Tools</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="form-group">
            <label>Level: {{ form.value.level }}%</label>
            <input type="range" min="0" max="100" formControlName="level" />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" (click)="close()">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Saving…' : 'Save' }}</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrl: './manage-skills.component.css',

})
export class ManageSkillsComponent implements OnInit {
  skills = signal<Skill[]>([]);
  showForm = signal(false);
  saving = signal(false);
  editingId = signal<string | null>(null);

  form!: FormGroup;

  constructor(private fb: FormBuilder, private skillService: SkillService) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      category: ['other'],
      level: [50],
    });
  }

  ngOnInit(): void { this.load(); }

  load(): void {
    this.skillService.getAll().subscribe({ next: (data) => this.skills.set(data) });
  }

  openNew(): void {
    this.form.reset({ name: '', category: 'other', level: 50 });
    this.editingId.set(null);
    this.showForm.set(true);
  }

  edit(s: Skill): void {
    this.form.patchValue(s);
    this.editingId.set(s._id!);
    this.showForm.set(true);
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const id = this.editingId();
    const req = id ? this.skillService.update(id, this.form.value) : this.skillService.create(this.form.value);
    req.subscribe({
      next: () => { this.saving.set(false); this.close(); this.load(); },
      error: () => this.saving.set(false),
    });
  }

  remove(s: Skill): void {
    if (!confirm(`Delete "${s.name}"?`)) return;
    this.skillService.delete(s._id!).subscribe({ next: () => this.load() });
  }

  close(): void { this.showForm.set(false); }
}
