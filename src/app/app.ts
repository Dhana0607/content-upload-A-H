import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VideoService } from './services/video.service';
import { Video } from './models/video.model';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { SelectionModel } from '@angular/cdk/collections';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatSidenavModule,
    MatIconModule,
    MatTableModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatMenuModule,
    MatTabsModule,
    MatProgressBarModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {

  private videoService = inject(VideoService);

  videos: Video[] = [];

  displayedColumns = [
    'select',
    'sno',
    'title',
    'tags',
    'size',
    'status',
    'uploadedDate',
    'converted',
    'actions'
  ];

  selection = new SelectionModel<Video>(true, []);

  multiSelectEnabled = false;

  ngOnInit(): void {
    this.videoService.getVideos().subscribe(data => {
      this.videos = data;
    });
  }

  /* ================= UPLOAD ================= */

  onFileSelected(event: any) {

    const file = event.target.files[0];
    if (!file) return;

    // ⭐ TEMP VIDEO (shows immediately)
    const tempVideo: Video = {
      title: file.name,
      duration: this.getRandomDuration(),
      size: file.size,
      status: 'Uploading',
      converted: false,
      tags: this.generateRandomTags(),
      uploadedAt: new Date(),
      thumbnailUrl: this.videoService.generatePlaceholderThumbnail(file.name),
      videoUrl: '',
      category: 'Upload',

      uploading: true,
      uploadProgress: 0
    };

    // show on top
    this.videos = [tempVideo, ...this.videos];

    // ⭐ SIMULATED UPLOAD
    const interval = setInterval(() => {

      if ((tempVideo.uploadProgress ?? 0) < 100) {
        tempVideo.uploadProgress = (tempVideo.uploadProgress ?? 0) + 10;
      }

      if ((tempVideo.uploadProgress ?? 0) >= 100) {

        clearInterval(interval);

        // Save metadata
        this.videoService.addVideo({
          ...tempVideo,
          status: 'Visible',
          uploading: false,
          converted: true
        }).then(() => {

          tempVideo.uploading = false;
          tempVideo.status = 'Visible';
          tempVideo.converted = true;

        }).catch(err => {
          console.error('Upload save failed', err);
        });
      }

    }, 300);

    event.target.value = '';
  }

  /* ================= IMAGE FALLBACK ================= */

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/defaultThumbnail.jpg';
  }

  /* ================= HELPERS ================= */

  private getRandomDuration(): string {
    const h = Math.floor(Math.random() * 2);
    const m = Math.floor(Math.random() * 60);
    const s = Math.floor(Math.random() * 60);
    return `${h.toString().padStart(2,'0')}:${m
      .toString()
      .padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
  }

  private generateRandomTags(): string[] {
    const tags = ['tutorial','workshop','demo','training','webinar'];
    const count = Math.floor(Math.random() * 3) + 1;
    return tags.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  /* ================= TABLE ================= */

  isAllSelected() {
    return this.selection.selected.length === this.videos.length;
  }

  masterToggle() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.videos.forEach(row => this.selection.select(row));
  }

  toggleRow(row: Video) {
    if (!this.multiSelectEnabled) return;
    this.selection.toggle(row);
  }

  deleteSelected() {
    const promises = this.selection.selected.map(v =>
      v.id ? this.videoService.deleteVideo(v.id) : Promise.resolve()
    );

    Promise.all(promises).then(() => {
      this.selection.clear();
    });
  }

  hideAllSelected() {
    const promises = this.selection.selected.map(v =>
      v.id
        ? this.videoService.updateVideo(v.id, { status: 'Hidden' })
        : Promise.resolve()
    );

    Promise.all(promises).then(() => {
      this.selection.clear();
    });
  }

  editVideo(video: Video) {
    const title = prompt('Enter new title:', video.title);
    if (title && video.id) {
      this.videoService.updateVideo(video.id, { title });
    }
  }

  deleteVideo(video: Video) {
    if (video.id && confirm(`Delete "${video.title}"?`)) {
      this.videoService.deleteVideo(video.id);
    }
  }

  viewDraft(video: Video) {
    alert(`Viewing draft for ${video.title}`);
  }

  toggleStatus(video: Video) {
    if (!video.id) return;

    const status = video.status === 'Visible'
      ? 'Hidden'
      : 'Visible';

    this.videoService.updateVideo(video.id, { status });
  }
}
