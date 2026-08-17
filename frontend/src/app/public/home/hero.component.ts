import { Component, OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { AboutService, About } from "../../core/services/about.service";
import { SkillService, Skill } from "../../core/services/skill.service";

@Component({
  selector: "app-hero",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero">
      <div class="grid-bg"></div>
      <span class="corner-tag">&lt;System.Init /&gt;</span>

      <div class="container hero-inner">
        <!-- Left column -->
        <div class="hero-left">
          <div class="kernel-badge">
            <span class="dot"></span>
            SYSTEM.KERNEL :: v2.5.0 ONLINE
          </div>

          <h1>Hello, I'm</h1>
          <h1 class="name">{{ about()?.fullName || "Your Name" }}</h1>

          <p class="tagline">
            <span class="accent-tag">&lt;{{ roleTag() }} /&gt;</span>
            {{ about()?.title || "Full Stack Developer" }}.
          </p>
          <p class="bio">
            {{
              about()?.bio ||
                "Building reliable, elegant software across the stack — from database to pixel."
            }}
          </p>

          <div class="cta-row">
            <button class="init-btn" (click)="scrollTo('projects')">
              <span class="prompt">&gt;_</span>
              <span class="init-text">
                <strong>Initialize OS</strong>
                <span class="progress-track"
                  ><span class="progress-fill"></span
                ></span>
                <small>sudo boot_gui · loading…</small>
              </span>
            </button>

            <a
              *ngIf="githubLink()"
              [href]="githubLink()"
              target="_blank"
              class="github-btn"
            >
              <span class="gh-icon">⌥</span>
              <span>Check out<br /><strong>GitHub</strong></span>
            </a>
          </div>

          <div class="modules" *ngIf="skills().length">
            <span class="modules-label">LOADED_MODULES:</span>
            <span class="module-tag" *ngFor="let s of skills()">{{
              s.name
            }}</span>
          </div>

          <p class="code-easter-egg">while(alive) &#123; code() &#125;</p>
        </div>

        <!-- Right column: code editor mock -->
        <div class="hero-right">
          <div class="editor-window">
            <div class="editor-titlebar">
              <span class="dot red"></span><span class="dot yellow"></span
              ><span class="dot green"></span>
              <span class="filename">portfolio.tsx</span>
            </div>
            <div class="editor-body">
              <pre><span class="ln">1</span>  <span class="cm">// Welcome to my workspace</span>
<span class="ln">2</span>  <span class="kw">import</span> &#123; <span class="cl">Developer</span> &#125; <span class="kw">from</span> <span class="str">'./universe'</span>;
<span class="ln">3</span>
<span class="ln">4</span>  <span class="kw">const</span> <span class="cl">Portfolio</span> = () =&gt; &#123;
<span class="ln">5</span>    <span class="kw">return</span> (
<span class="ln">6</span>      &lt;<span class="tag">Developer</span>
<span class="ln">7</span>        <span class="at">name</span>=<span class="str">"{{ about()?.fullName || 'Your Name' }}"</span>
<span class="ln">8</span>        <span class="at">role</span>=<span class="str">"{{ about()?.title || 'Full Stack Developer' }}"</span>
<span class="ln">9</span>        <span class="at">passion</span>=<span class="str">"{{ shortBio() }}"</span>
<span class="ln">10</span>      /&gt;
<span class="ln">11</span>    );
<span class="ln">12</span>  &#125;;</pre>
            </div>
            <div class="editor-actions">
              <button
                class="btn btn-primary btn-sm"
                (click)="scrollTo('about')"
              >
                ▷ Run Profile
              </button>
              <button
                class="btn btn-outline btn-sm"
                (click)="scrollTo('projects')"
              >
                🗂 View Projects
              </button>
            </div>
          </div>
        </div>
      </div>

      <button class="scroll-down" (click)="scrollTo('about')">⌄</button>
    </section>
  `,
  styleUrl: "./hero.component.css",
})
export class HeroComponent implements OnInit {
  about = signal<About | null>(null);
  skills = signal<Skill[]>([]);

  constructor(
    private aboutService: AboutService,
    private skillService: SkillService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.aboutService
      .getAbout()
      .subscribe({ next: (data) => this.about.set(data) });
    this.skillService
      .getAll()
      .subscribe({ next: (data) => this.skills.set(data.slice(0, 6)) });
  }

  githubLink(): string {
    return this.about()?.socialLinks?.github || "";
  }

  roleTag(): string {
    const t = this.about()?.title || "Developer";
    return t.split(" ")[0];
  }

  shortBio(): string {
    const bio = this.about()?.bio || "Engineering beyond boundaries";
    return bio.length > 46 ? bio.slice(0, 46) + "…" : bio;
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
}
