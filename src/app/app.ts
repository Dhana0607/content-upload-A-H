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
import { MatChipsModule } from '@angular/material/chips';

import { SelectionModel } from '@angular/cdk/collections';

// Import form components
import { AddVideoFormComponent } from './components/add-video-form/add-video-form.component';
import { AddAudioFormComponent } from './components/add-audio-form/add-audio-form.component';
import { AddImageFormComponent } from './components/add-image-form/add-image-form.component';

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
    MatProgressBarModule,
    MatChipsModule,
    AddVideoFormComponent,
    AddAudioFormComponent,
    AddImageFormComponent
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

  // View state management
  currentView: 'table' | 'add-video' | 'add-audio' | 'add-image' = 'table';
  selectedTab: 'video' | 'audio' | 'image' = 'video';

  // Filter values
  filterTags: string[] = [];
  filterContentType = '';
  filterTime = '';
  filterVisibility = '';
  filterDate = '';
  searchText = '';

  // Available options
  availableTags = ['Testimonial', 'Course', 'Event', 'Podcast'];
  timeOptions = ['Last Year', 'Last Month', 'Last 7 Days', 'Before 24 Hours'];
  visibilityOptions = ['All', 'Only Visible', 'Only Hidden'];

  ngOnInit(): void {
    this.videoService.getVideos().subscribe(data => {
      this.videos = data;
    });
  }

  private simulateUpload(video: Video) {

    const tempVideo: Video = {
      ...video,
      status: 'Uploading',
      uploading: true,
      uploadProgress: 0
    };
  
    this.videos = [tempVideo, ...this.videos];
    this.backToTable();
  
    const interval = setInterval(() => {
  
      if ((tempVideo.uploadProgress ?? 0) < 100) {
        tempVideo.uploadProgress! += 10;
      }
  
      if ((tempVideo.uploadProgress ?? 0) >= 100) {
        clearInterval(interval);
  
        this.videoService.addVideo({
          ...tempVideo,
          status: 'Visible',
          uploading: false,
          converted: true
        }).then(() => {
          tempVideo.uploading = false;
          tempVideo.status = 'Visible';
          tempVideo.converted = true;
        });
  
      }
  
    }, 300);
  }

  onTagToggle(tag: string, checked: boolean) {
    if (checked) {
      if (!this.filterTags.includes(tag)) {
        this.filterTags.push(tag);
      }
    } else {
      this.filterTags = this.filterTags.filter(t => t !== tag);
    }
  }

  /* ================= VIEW NAVIGATION ================= */

  showAddVideoForm() {
    this.currentView = 'add-video';
  }

  showAddAudioForm() {
    this.currentView = 'add-audio';
  }

  showAddImageForm() {
    this.currentView = 'add-image';
  }

  backToTable() {
    this.currentView = 'table';
  }

  onTabChange(tab: 'video' | 'audio' | 'image') {
    this.selectedTab = tab;
    this.backToTable();
  }

  /* ================= FORM CALLBACKS ================= */

  onVideoAdded(video: Video) {
      this.simulateUpload(video);
  }

  onAudioAdded(audio: Video) {
      this.simulateUpload(audio);
  }

  onImageAdded(image: Video) {
      this.simulateUpload(image);
  }

  /* ================= UPLOAD (Quick Add from Table) ================= */

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    // Create temp video for immediate display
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

    this.videos = [tempVideo, ...this.videos];

    // Simulate upload
    const interval = setInterval(() => {
      if ((tempVideo.uploadProgress ?? 0) < 100) {
        tempVideo.uploadProgress = (tempVideo.uploadProgress ?? 0) + 10;
      }

      if ((tempVideo.uploadProgress ?? 0) >= 100) {
        clearInterval(interval);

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
    return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
  }

  private generateRandomTags(): string[] {
    const tags = ['tutorial','workshop','demo','training','webinar'];
    const count = Math.floor(Math.random() * 3) + 1;
    return tags.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  /* ================= TABLE OPERATIONS ================= */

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

    const status = video.status === 'Visible' ? 'Hidden' : 'Visible';
    this.videoService.updateVideo(video.id, { status });
  }

  /* ================= FILTERS ================= */

  get filteredVideos(): Video[] {
    return this.videos.filter(video => {
      // Search filter
      if (this.searchText && !video.title.toLowerCase().includes(this.searchText.toLowerCase())) {
        return false;
      }

      // Tags filter
      if (this.filterTags.length > 0) {
        const hasTag = this.filterTags.some(tag => video.tags?.includes(tag));
        if (!hasTag) return false;
      }

      // Visibility filter
      if (this.filterVisibility === 'Only Visible' && video.status !== 'Visible') return false;
      if (this.filterVisibility === 'Only Hidden' && video.status !== 'Hidden') return false;

      // Time filter (you can implement date logic here)
      // Content type filter (you can implement category logic here)

      return true;
    });
  }
}