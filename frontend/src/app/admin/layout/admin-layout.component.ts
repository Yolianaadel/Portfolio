import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-shell">
      <aside class="sidebar">
        <a routerLink="/" class="brand">&lt;Dev<span>.Folio</span>/&gt;</a>
        <p class="tag">ADMIN DASHBOARD</p>
        <nav>
          <a routerLink="/admin" [routerLinkActiveOptions]="{exact:true}" routerLinkActive="active">Overview</a>
          <a routerLink="/admin/about" routerLinkActive="active">About</a>
          <a routerLink="/admin/projects" routerLinkActive="active">Projects</a>
          <a routerLink="/admin/skills" routerLinkActive="active">Skills</a>
          <a routerLink="/admin/education" routerLinkActive="active">Education</a>
          <a routerLink="/admin/messages" routerLinkActive="active">Messages</a>
        </nav>
        <a routerLink="/" class="view-site">↩ View site</a>
      </aside>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrl: './admin-layout.component.css',

})
export class AdminLayoutComponent {}
