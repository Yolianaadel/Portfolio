import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./admin/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'about',
        loadComponent: () => import('./admin/manage-about/manage-about.component').then((m) => m.ManageAboutComponent),
      },
      {
        path: 'projects',
        loadComponent: () => import('./admin/manage-projects/manage-projects.component').then((m) => m.ManageProjectsComponent),
      },
      {
        path: 'skills',
        loadComponent: () => import('./admin/manage-skills/manage-skills.component').then((m) => m.ManageSkillsComponent),
      },
      {
        path: 'education',
        loadComponent: () => import('./admin/manage-education/manage-education.component').then((m) => m.ManageEducationComponent),
      },
      {
        path: 'messages',
        loadComponent: () => import('./admin/manage-contact/manage-contact.component').then((m) => m.ManageContactComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
