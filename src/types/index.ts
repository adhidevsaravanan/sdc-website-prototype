export interface Event {
  _id?: string;
  title: string;
  date: string;
  description: string;
  image?: string;
  registerLink?: string;
  tags?: string[];
}

export interface Member {
  _id?: string;
  name: string;
  role: string;
  department: string;
  academicYear: string;
  photo?: string;
  linkedin?: string;
  instagram?: string;
  github?: string;
}

export interface GalleryImage {
  _id?: string;
  image: string;
  title?: string;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface Advisor {
  name: string;
  title: string;
  department: string;
  photo?: string;
  email?: string;
  linkedin?: string;
}
