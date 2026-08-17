import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <p>© {{ year }} All rights reserved. Built with the MEAN Stack 💜</p>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.css',

})
export class FooterComponent {
  year = new Date().getFullYear();
}
