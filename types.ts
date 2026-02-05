
export interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  category: 'workshop' | 'competition' | 'social' | 'holiday';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  type: 'image' | 'video';
}
