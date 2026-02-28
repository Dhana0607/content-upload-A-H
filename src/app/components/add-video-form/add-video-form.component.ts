import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { Video } from '../../models/video.model';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-add-video-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatChipsModule,
    MatCheckboxModule
  ],
  templateUrl: './add-video-form.component.html',
  styleUrls: ['./add-video-form.component.scss']
})
export class AddVideoFormComponent {
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSave = new EventEmitter<Video>();

  // Form data
  title = '';
  description = '';
  thumbnailFile: File | null = null;
  thumbnailPreview = '';
  videoFile: File | null = null;
  videoDuration = '';
  videoSize = '';
  selectedContentTypes: string[] = [];
  tags: string[] = [];
  newTag = '';
  visibleOnSite = true;

  // Options
  contentTypeOptions = ['Testimonial', 'Event', 'Podcast', 'Course'];

  onThumbnailSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.thumbnailFile = file;
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.thumbnailPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onVideoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.videoFile = file;
      this.videoSize = `${(file.size / (1024 * 1024)).toFixed(2)} GB`;
      
      // Get video duration (simplified)
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        const duration = video.duration;
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60);
        this.videoDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`;
      };
      video.src = URL.createObjectURL(file);
    }
  }

  addTag() {
    if (this.newTag.trim() && !this.tags.includes(this.newTag.trim())) {
      this.tags.push(this.newTag.trim());
      this.newTag = '';
    }
  }

  removeTag(tag: string) {
    this.tags = this.tags.filter(t => t !== tag);
  }

  toggleContentType(type: string, checked: boolean) {
    if (checked) {
      this.selectedContentTypes.push(type);
    } else {
      this.selectedContentTypes = this.selectedContentTypes.filter(t => t !== type);
    }
  }

  addContentType() {
    const newType = prompt('Enter new content type:');
    if (newType && !this.contentTypeOptions.includes(newType)) {
      this.contentTypeOptions.push(newType);
    }
  }

  handleCancel() {
    this.onCancel.emit();
  }

  handleSave() {
    const video: Video = {
      title: this.title,
      duration: this.videoDuration || '00:00',
      size: this.videoFile?.size || 0,
      status: this.visibleOnSite ? 'Visible' : 'Hidden',
      converted: true,
      tags: this.selectedContentTypes,
      uploadedAt: new Date(),
      thumbnailUrl: this.thumbnailPreview || 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Video',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Upload'
    };

    this.onSave.emit(video);
  }

  saveDraft() {
    // Same as save but with different status
    const video: Video = {
      title: this.title,
      duration: this.videoDuration || '00:00',
      size: this.videoFile?.size || 0,
      status: 'Draft',
      converted: false,
      tags: this.tags,
      uploadedAt: new Date(),
      thumbnailUrl: this.thumbnailPreview || 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Video',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Draft'
    };

    this.onSave.emit(video);
  }
}