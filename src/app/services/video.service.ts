import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  collectionData, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  orderBy 
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Video } from '../models/video.model';

@Injectable({
  providedIn: 'root'
})
export class VideoService {
  private firestore = inject(Firestore);
  private videosCollection = collection(this.firestore, 'videos');

  /**
   * Get all videos from Firestore (sorted by upload date)
   */
  getVideos(): Observable<Video[]> {
    const videosQuery = query(this.videosCollection, orderBy('uploadedAt', 'desc'));
    return collectionData(videosQuery, { idField: 'id' }) as Observable<Video[]>;
  }

  /**
   * Add a new video document to Firestore (metadata only)
   */
  addVideo(video: Video): Promise<any> {
    return addDoc(this.videosCollection, {
      ...video,
      uploadedAt: new Date()
    });
  }

  /**
   * Update an existing video
   */
  updateVideo(id: string, video: Partial<Video>): Promise<void> {
    const videoDoc = doc(this.firestore, `videos/${id}`);
    return updateDoc(videoDoc, video);
  }

  /**
   * Delete a video document
   */
  deleteVideo(id: string): Promise<void> {
    const videoDoc = doc(this.firestore, `videos/${id}`);
    return deleteDoc(videoDoc);
  }

  

  /**
   * Generate a placeholder thumbnail URL
   */
  generatePlaceholderThumbnail(title: string): string {
    // Use a free placeholder service
    const encodedTitle = encodeURIComponent(title.substring(0, 20));
    return `https://via.placeholder.com/150/FF1493/FFFFFF?text=${encodedTitle}`;
  }
}