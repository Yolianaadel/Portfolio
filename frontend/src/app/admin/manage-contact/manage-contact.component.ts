import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService, ContactMessage } from '../../core/services/contact.service';

@Component({
  selector: 'app-manage-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1 class="page-title">Messages</h1>
    <p class="page-subtitle">Messages sent through your contact form</p>

    <div class="list" *ngIf="messages().length; else empty">
      <div class="card msg-card" *ngFor="let m of messages()" [class.unread]="!m.isRead">
        <div class="msg-head">
          <div>
            <strong>{{ m.name }}</strong>
            <span class="email">{{ m.email }}</span>
          </div>
          <span class="date">{{ formatDate(m.createdAt) }}</span>
        </div>
        <p class="subject" *ngIf="m.subject">{{ m.subject }}</p>
        <p class="body">{{ m.message }}</p>
        <div class="msg-actions">
          <button class="btn btn-outline btn-sm" *ngIf="!m.isRead" (click)="markRead(m)">Mark as read</button>
          <button class="btn btn-danger btn-sm" (click)="remove(m)">Delete</button>
        </div>
      </div>
    </div>
    <ng-template #empty><p class="empty">No messages yet.</p></ng-template>
  `,
  styleUrl: './manage-contact.component.css',

})
export class ManageContactComponent implements OnInit {
  messages = signal<ContactMessage[]>([]);

  constructor(private contactService: ContactService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.contactService.getAll().subscribe({ next: (data) => this.messages.set(data) });
  }

  markRead(m: ContactMessage): void {
    this.contactService.markAsRead(m._id!).subscribe({ next: () => this.load() });
  }

  remove(m: ContactMessage): void {
    if (!confirm('Delete this message?')) return;
    this.contactService.delete(m._id!).subscribe({ next: () => this.load() });
  }

  formatDate(d?: string): string {
    if (!d) return '';
    return new Date(d).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  }
}
