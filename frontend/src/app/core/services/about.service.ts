import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface About {
  _id?: string;
  fullName: string;
  title: string;
  bio: string;
  email?: string;
  phone?: string;
  location?: string;
  profileImage?: string;
  cvFile?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    website?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class AboutService {
  private apiUrl = `${environment.apiUrl}/about`;

  constructor(private http: HttpClient) {}

  getAbout(): Observable<About> {
    return this.http.get<About>(this.apiUrl);
  }

  saveAbout(data: About): Observable<About> {
    return this.http.put<About>(this.apiUrl, data);
  }
}
