import type { TeamMember } from "@/types/team";

/**
 * SAMPLE DATA ONLY. These are NOT real trustees or office bearers.
 * Replace with confirmed members (or the /api/v1/team response) once approved by the trust.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    fullName: "Sample Member One",
    designation: "Designation (to be confirmed)",
    bio: "Sample biography. Replace this text with an approved short introduction of the member.",
    photo: "/images/team/member-1.svg",
    photoAlt: "Sample profile placeholder",
    isSample: true,
  },
  {
    id: "t2",
    fullName: "Sample Member Two",
    designation: "Designation (to be confirmed)",
    bio: "Sample biography. Replace this text with an approved short introduction of the member.",
    photo: "/images/team/member-2.svg",
    photoAlt: "Sample profile placeholder",
    isSample: true,
  },
  {
    id: "t3",
    fullName: "Sample Member Three",
    designation: "Designation (to be confirmed)",
    bio: "Sample biography. Replace this text with an approved short introduction of the member.",
    photo: "/images/team/member-3.svg",
    photoAlt: "Sample profile placeholder",
    isSample: true,
  },
  {
    id: "t4",
    fullName: "Sample Member Four",
    designation: "Designation (to be confirmed)",
    bio: "Sample biography. Replace this text with an approved short introduction of the member.",
    photo: "/images/team/member-4.svg",
    photoAlt: "Sample profile placeholder",
    isSample: true,
  },
];
