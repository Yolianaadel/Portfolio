import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService, Project } from '../../core/services/project.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section">
      <div class="container">
        <h2 class="section-title">Projects</h2>
        <p class="section-subtitle">A selection of things I've built</p>

        <div class="grid" *ngIf="projects().length; else empty">
          <div class="card project-card" *ngFor="let p of projects()">
            <img *ngIf="p.image" [src]="p.image" [alt]="p.title" class="project-img" />
            <div class="project-body">
              <h3>{{ p.title }} <span class="badge" *ngIf="p.featured">Featured</span></h3>
              <p>{{ p.description }}</p>
              <div class="tech-tags">
                <span class="tag" *ngFor="let t of p.technologies">{{ t }}</span>
              </div>
              <div class="project-links">
                <a *ngIf="p.liveLink" [href]="p.liveLink" target="_blank" class="btn btn-primary btn-sm">Live Demo</a>
                <a *ngIf="p.githubLink" [href]="p.githubLink" target="_blank" class="btn btn-outline btn-sm">Source</a>
              </div>
            </div>
          </div>
        </div>
        <ng-template #empty><p class="empty">No projects added yet.</p></ng-template>
      </div>
    </section>
  `,
    styleUrl: './projects.component.css',

})
export class ProjectsComponent implements OnInit {
  projects = signal<Project[]>([]);

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projectService.getAll().subscribe({ next: (data) => this.projects.set(data) });
  }
}
