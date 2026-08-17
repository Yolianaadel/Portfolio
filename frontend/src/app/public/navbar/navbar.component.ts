import { Component, signal } from "@angular/core";

@Component({
  selector: "app-navbar",
  standalone: true,
  template: `
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="#home" class="logo">&lt;Dev<span>.Folio</span>/&gt;</a>
        <ul class="links" [class.open]="menuOpen()">
          <li>
            <a
              href="#home"
              [class.active]="activeLink() === 'home'"
              (click)="select('home')"
              >Home</a
            >
          </li>
          <li>
            <a
              href="#about"
              [class.active]="activeLink() === 'about'"
              (click)="select('about')"
              >About</a
            >
          </li>
          <li>
            <a
              href="#projects"
              [class.active]="activeLink() === 'projects'"
              (click)="select('projects')"
              >Projects</a
            >
          </li>
          <li>
            <a
              href="#skills"
              [class.active]="activeLink() === 'skills'"
              (click)="select('skills')"
              >Skills</a
            >
          </li>
          <li>
            <a
              href="#education"
              [class.active]="activeLink() === 'education'"
              (click)="select('education')"
              >Education</a
            >
          </li>
          <li>
            <a
              href="#contact"
              [class.active]="activeLink() === 'contact'"
              (click)="select('contact')"
              >Contact</a
            >
          </li>
        </ul>
        <button class="burger" (click)="toggle()">☰</button>
      </div>
    </nav>
  `,
  styleUrl: './navbar.component.css',

})
export class NavbarComponent {
  menuOpen = signal(false);
  activeLink = signal("home");
  toggle() {
    this.menuOpen.update((v) => !v);
  }
  select(link: string) {
    this.activeLink.set(link);
    this.menuOpen.set(false);
  }
}
