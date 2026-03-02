export interface PortfolioItem {
  id: number;
  title: string;
  designer: string;
  category: string;
  image: string;
  views: number;
  likes: number;
  description: string;
}

export interface ArchiveItem {
  id: number;
  title: string;
  type: string;
  owner: string;
  uploadDate: string;
  fileSize: string;
  thumbnail: string;
  description: string;
  category: string;
}

