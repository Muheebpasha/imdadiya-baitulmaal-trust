export interface TeamSocialLink {
  platform: "linkedin" | "facebook" | "x" | "website";
  href: string;
}

export interface TeamMember {
  id: string;
  fullName: string;
  designation: string;
  bio: string;
  photo: string;
  photoAlt: string;
  socials?: TeamSocialLink[];
  /** True while the entry is sample data and not a real trustee or office bearer. */
  isSample: boolean;
}
