import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { SkillService } from '../../core/services/skill.service';
import { EducationService } from '../../core/services/education.service';
import { ContactService } from '../../core/services/contact.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1 class="page-title">Overview</h1>
    <p class="page-subtitle">Quick snapshot of your portfolio content</p>

    <div class="stats-grid">
      <a routerLink="/admin/projects" class="card stat-card">
        <span class="stat-num">{{ projectsCount() }}</span>
        <span class="stat-label">Projects</span>
      </a>
      <a routerLink="/admin/skills" class="card stat-card">
        <span class="stat-num">{{ skillsCount() }}</span>
        <span class="stat-label">Skills</span>
      </a>
      <a routerLink="/admin/education" class="card stat-card">
        <span class="stat-num">{{ educationCount() }}</span>
        <span class="stat-label">Journey Entries</span>
      </a>
      <a routerLink="/admin/messages" class="card stat-card">
        <span class="stat-num">{{ unreadCount() }}</span>
        <span class="stat-label">Unread Messages</span>
      </a>
    </div>

    <div class="card quick-links">
      <h3>Quick Actions</h3>
      <div class="links-row">
        <a routerLink="/admin/about" class="btn btn-outline btn-sm">Edit About Info</a>
        <a routerLink="/admin/projects" class="btn btn-outline btn-sm">Add Project</a>
        <a routerLink="/admin/skills" class="btn btn-outline btn-sm">Add Skill</a>
        <a routerLink="/admin/education" class="btn btn-outline btn-sm">Add Education Entry</a>
      </div>
    </div>
  `,
  styleUrl: './dashboard.component.css',

})
export class DashboardComponent implements OnInit {
  projectsCount = signal(0);
  skillsCount = signal(0);
  educationCount = signal(0);
  unreadCount = signal(0);

  constructor(
    private projectService: ProjectService,
    private skillService: SkillService,
    private educationService: EducationService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    this.projectService.getAll().subscribe({ next: (d) => this.projectsCount.set(d.length) });
    this.skillService.getAll().subscribe({ next: (d) => this.skillsCount.set(d.length) });
    this.educationService.getAll().subscribe({ next: (d) => this.educationCount.set(d.length) });
    this.contactService.getAll().subscribe({ next: (d) => this.unreadCount.set(d.filter((m) => !m.isRead).length) });
  }
}
