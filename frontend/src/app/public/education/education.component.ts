import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EducationService, Education } from '../../core/services/education.service';

const TYPE_LABELS: Record<string, string> = {
  education: 'Education',
  experience: 'Experience',
  certificate: 'Certificate',
};

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="education" class="section">
      <div class="container">
        <h2 class="section-title">Education</h2>
        <p class="section-subtitle">Education, experience &amp; certificates</p>

        <div class="timeline" *ngIf="items().length; else empty">
          <div class="timeline-item" *ngFor="let e of items()">
            <div class="timeline-dot"></div>
            <div class="card timeline-card">
              <span class="badge">{{ typeLabel(e.type) }}</span>
              <h3>{{ e.degree }}</h3>
              <p class="institution">{{ e.institution }} <span *ngIf="e.fieldOfStudy">· {{ e.fieldOfStudy }}</span></p>
              <p class="dates">{{ formatDate(e.startDate) }} — {{ e.endDate ? formatDate(e.endDate) : 'Present' }}</p>
              <p class="desc" *ngIf="e.description">{{ e.description }}</p>
            </div>
          </div>
        </div>
        <ng-template #empty><p class="empty">No entries added yet.</p></ng-template>
      </div>
    </section>
  `,
    styleUrl: './education.component.css',

})
export class EducationComponent implements OnInit {
  items = signal<Education[]>([]);

  constructor(private educationService: EducationService) {}

  ngOnInit(): void {
    this.educationService.getAll().subscribe({ next: (data) => this.items.set(data) });
  }

  typeLabel(t: string): string {
    return TYPE_LABELS[t] || t;
  }

  formatDate(d: string): string {
    if (!d) return '';
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  }
}
