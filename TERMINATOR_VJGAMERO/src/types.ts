export interface Specialty {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  details: string[];
  iconName: 'scale' | 'gavel' | 'building' | 'users' | 'briefcase' | 'shield';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phones: string[];
  email: string;
  experienceYears: number;
  isFounder?: boolean;
  about: string;
  curriculum: {
    sectionTitle: string;
    items: string[];
  }[];
  avatarBgColor: string;
  imageUrl?: string;
}

export interface OfficeBranch {
  name: string;
  address: string;
  phone: string;
  phoneLink: string;
  schedule: string;
  mapEmbedPlaceholder?: string;
  imageUrl?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}
