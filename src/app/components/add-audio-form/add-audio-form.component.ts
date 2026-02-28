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
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Video } from '../../models/video.model';

@Component({
  selector: 'app-add-audio-form',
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
  templateUrl: './add-audio-form.component.html',
  styleUrls: ['./add-audio-form.component.scss']
})
export class AddAudioFormComponent {
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSave = new EventEmitter<Video>();

  // Form data
  title = '';
  description = '';
  thumbnailFile: File | null = null;
  thumbnailPreview = '';
  audioFile: File | null = null;
  audioDuration = '';
  audioSize = '';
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
      
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.thumbnailPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onAudioSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.audioFile = file;
      this.audioSize = `${(file.size / (1024 * 1024)).toFixed(2)} GB`;
      
      const audio = document.createElement('audio');
      audio.preload = 'metadata';
      audio.onloadedmetadata = () => {
        const duration = audio.duration;
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60);
        this.audioDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`;
      };
      audio.src = URL.createObjectURL(file);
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
    const audio: Video = {
      title: this.title,
      duration: this.audioDuration || '00:00',
      size: this.audioFile?.size || 0,
      status: this.visibleOnSite ? 'Visible' : 'Hidden',
      converted: true,
      tags: this.selectedContentTypes,
      uploadedAt: new Date(),
      thumbnailUrl: this.thumbnailPreview || 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Audio',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Upload'
    };

    this.onSave.emit(audio);
  }



  saveDraft() {
    const audio: Video = {
      title: this.title,
      duration: this.audioDuration || '00:00',
      size: this.audioFile?.size || 0,
      status: 'Draft',
      converted: false,
      tags: this.tags,
      uploadedAt: new Date(),
      thumbnailUrl: this.thumbnailPreview || 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Audio',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Draft'
    };

    this.onSave.emit(audio);
  }
}