import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService, Skill } from '../../core/services/skill.service';

const CATEGORY_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  devops: 'DevOps',
  tools: 'Tools',
  other: 'Other',
};

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section alt-bg">
      <div class="container">
        <h2 class="section-title">Skills</h2>
        <p class="section-subtitle">Technologies and tools I work with</p>

        <div class="cat-grid" *ngIf="grouped().length; else empty">
          <div class="card cat-card" *ngFor="let g of grouped()">
            <h3>{{ g.label }}</h3>
            <div class="skill-row" *ngFor="let s of g.items">
              <div class="skill-head">
                <span>{{ s.name }}</span>
                <span class="level">{{ s.level }}%</span>
              </div>
              <div class="bar-track"><div class="bar-fill" [style.width.%]="s.level"></div></div>
            </div>
          </div>
        </div>
        <ng-template #empty><p class="empty">No skills added yet.</p></ng-template>
      </div>
    </section>
  `,
    styleUrl: './skills.component.css',

})
export class SkillsComponent implements OnInit {
  skills = signal<Skill[]>([]);

  grouped = computed(() => {
    const map = new Map<string, Skill[]>();
    for (const s of this.skills()) {
      const arr = map.get(s.category) || [];
      arr.push(s);
      map.set(s.category, arr);
    }
    return Array.from(map.entries()).map(([key, items]) => ({
      label: CATEGORY_LABELS[key] || key,
      items,
    }));
  });

  constructor(private skillService: SkillService) {}

  ngOnInit(): void {
    this.skillService.getAll().subscribe({ next: (data) => this.skills.set(data) });
  }
}
