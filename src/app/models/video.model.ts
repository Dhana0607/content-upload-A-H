export interface Video {
    id?: string;
    title: string;
    duration: string;
    size: number;
    status: string;
    converted: boolean;
    tags: string[];
    uploadedAt: Date;
    thumbnailUrl: string;
    videoUrl: string;
    category: string;

    uploading?: boolean;
    uploadProgress?: number;
  }