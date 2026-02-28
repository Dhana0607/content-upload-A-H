import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Video } from '../../models/video.model';

@Component({
  selector: 'app-add-image-form',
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
    MatCheckboxModule
  ],
  templateUrl: './add-image-form.component.html',
  styleUrls: ['./add-image-form.component.scss']
})
export class AddImageFormComponent {
  @Output() onCancel = new EventEmitter<void>();
  @Output() onSave = new EventEmitter<Video>();

  // Form data
  title = '';
  imageFile: File | null = null;
  imageSize = '';
  selectedContentTypes: string[] = [];
  visibleOnSite = true;

  // Options
  contentTypeOptions = ['Testimonial', 'Event', 'Podcast', 'Course'];

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;
      this.imageSize = `${(file.size / (1024 * 1024)).toFixed(2)} GB`;
    }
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
    const image: Video = {
      title: this.title,
      duration: '00:00',
      size: this.imageFile?.size || 0,
      status: this.visibleOnSite ? 'Visible' : 'Hidden',
      converted: true,
      tags: this.selectedContentTypes,
      uploadedAt: new Date(),
      thumbnailUrl: 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Image',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Upload'
    };

    this.onSave.emit(image);
  }

  saveDraft() {
    const image: Video = {
      title: this.title,
      duration: '00:00',
      size: this.imageFile?.size || 0,
      status: 'Draft',
      converted: false,
      tags: [],
      uploadedAt: new Date(),
      thumbnailUrl: 'https://via.placeholder.com/150/FF1493/FFFFFF?text=Image',
      videoUrl: '',
      category: this.selectedContentTypes.join(', ') || 'Draft'
    };

    this.onSave.emit(image);
  }
}