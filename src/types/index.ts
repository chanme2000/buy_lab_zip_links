export interface Socials {
  instagram?: string;
  threads?: string;
  youtube?: string;
}

export interface Profile {
  id: string;
  avatarUrl: string;
  description: string;
  socials: Socials;
}

export interface ProductLink {
  id: number;
  title: string;
  hook: string;
  price: string;
  imageUrl: string;
  coupangUrl: string;
  tags: string[];
}

export interface DataPayload {
  profile: Profile;
  links: ProductLink[];
}
