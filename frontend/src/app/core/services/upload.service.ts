import { Injectable } from '@angular/core';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UploadResult {
  url: string;
  filename: string;
}

@Injectable({ providedIn: 'root' })
export class UploadService {
  private apiUrl = `${environment.apiUrl}/upload`;

  constructor(private http: HttpClient) {}

  upload(file: File): Observable<UploadResult> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<UploadResult>(this.apiUrl, formData);
  }
}
