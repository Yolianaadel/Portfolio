import { Component, OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AboutService, About } from "../../core/services/about.service";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section">
      <div class="container" *ngIf="about() as a">
        <h2 class="section-title">About Me</h2>
        <p class="section-subtitle">A quick look at who I am</p>

        <div class="about-grid">
          <div class="avatar-col">
            <img
              *ngIf="a.profileImage"
              [src]="a.profileImage"
              [alt]="a.fullName"
              class="avatar"
            />
            <div class="avatar placeholder" *ngIf="!a.profileImage">
              {{ initials(a.fullName) }}
            </div>
            <a
              *ngIf="a.cvFile"
              [href]="a.cvFile"
              target="_blank"
              class="btn btn-primary"
              style="margin-top:22px;"
              >Download CV</a
            >
          </div>

          <div class="info-col">
            <p class="bio">{{ a.bio }}</p>
            <div class="info-grid">
              <div class="card info-item" *ngIf="a.email">
                <span class="badge">Email</span>
                <p>{{ a.email }}</p>
              </div>
              <div class="card info-item" *ngIf="a.phone">
                <span class="badge">Phone</span>
                <p>{{ a.phone }}</p>
              </div>
              <div class="card info-item" *ngIf="a.location">
                <span class="badge">Location</span>
                <p>{{ a.location }}</p>
              </div>
            </div>
            <div class="socials" *ngIf="a.socialLinks">
              <a
                *ngIf="a.socialLinks.github"
                [href]="a.socialLinks.github"
                target="_blank"
                title="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.26 5.7.42.36.78 1.08.78 2.17 0 1.57-.02 2.83-.02 3.22 0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z"
                  />
                </svg>
              </a>
              <a
                *ngIf="a.socialLinks.linkedin"
                [href]="a.socialLinks.linkedin"
                target="_blank"
                title="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path
                    d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z"
                  />
                </svg>
              </a>
              <a
                *ngIf="a.socialLinks.twitter"
                [href]="a.socialLinks.twitter"
                target="_blank"
                title="Twitter / X"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path
                    d="M18.9 1.5h3.7l-8.1 9.3 9.5 12.7h-7.5l-5.9-7.7-6.7 7.7H0l8.7-10-9.1-12h7.6l5.3 7.1 6.4-7.1Zm-1.3 19.6h2L6.5 3.6H4.3l13.3 17.5Z"
                  />
                </svg>
              </a>
              <a
                *ngIf="a.socialLinks.facebook"
                [href]="a.socialLinks.facebook"
                target="_blank"
                title="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path
                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12Z"
                  />
                </svg>
              </a>
              <a
                *ngIf="a.socialLinks.website"
                [href]="a.socialLinks.website"
                target="_blank"
                title="Website"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path
                    d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm7.93 9h-3.4a15.6 15.6 0 0 0-1.3-5.6A8.03 8.03 0 0 1 19.93 11ZM12 4.06c.9 1.2 1.98 3.4 2.5 6.94h-5c.52-3.54 1.6-5.74 2.5-6.94ZM8.77 5.4A15.6 15.6 0 0 0 7.47 11h-3.4a8.03 8.03 0 0 1 4.7-5.6ZM4.07 13h3.4a15.6 15.6 0 0 0 1.3 5.6A8.03 8.03 0 0 1 4.07 13ZM12 19.94c-.9-1.2-1.98-3.4-2.5-6.94h5c-.52 3.54-1.6 5.74-2.5 6.94Zm3.23-1.34c.63-1.6 1.1-3.5 1.3-5.6h3.4a8.03 8.03 0 0 1-4.7 5.6Z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="container" *ngIf="!about() && loaded()">
        <p class="empty">No data yet. Add it from the Dashboard.</p>
      </div>
    </section>
  `,
    styleUrl: './about.component.css',

})
export class AboutComponent implements OnInit {
  about = signal<About | null>(null);
  loaded = signal(false);

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe({
      next: (data) => {
        this.about.set(data);
        this.loaded.set(true);
      },
      error: () => this.loaded.set(true),
    });
  }

  initials(name: string): string {
    if (!name) return "";
    return name
      .trim()
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("");
  }
}
