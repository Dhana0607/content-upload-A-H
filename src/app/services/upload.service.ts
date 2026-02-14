import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UploadService {

  constructor(private http: HttpClient) {}

  uploadVideo(file: File): Observable<HttpEvent<any>> {

    const formData = new FormData();
    formData.append('video', file);

    return this.http.post<any>(
      'http://localhost:3000/upload',
      formData,
      {
        reportProgress: true,
        observe: 'events'
      }
    );
  }
}
