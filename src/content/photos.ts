/**
 * Club photographs. Files live in src/assets/photos/ (up to 1920px wide).
 * Strip location data and blur name badges first, and only publish photos
 * people agreed to. Alt text describes what is visible; never name people.
 */

import type { StaticImageData } from "next/image";
import classroom from "@/assets/photos/classroom.webp";
import clubRoom from "@/assets/photos/club-room.webp";
import conferenceGroup from "@/assets/photos/conference-group.webp";
import conferenceStage from "@/assets/photos/conference-stage.webp";
import rooftop from "@/assets/photos/rooftop.webp";

type Photo = {
  src: StaticImageData;
  alt: string;
  /** The point to keep in view when cropped, as CSS object-position. */
  focus: string;
};

export const photos = {
  conferenceGroup: {
    src: conferenceGroup,
    alt: "Eleven club members in front of a conference backdrop covered in sponsor logos.",
    focus: "50% 55%",
  },
  classroom: {
    src: classroom,
    alt: "Club members standing arm in arm in a classroom after a meeting.",
    focus: "50% 55%",
  },
  rooftop: {
    src: rooftop,
    alt: "A speaker addresses a circle of students and guests on a rooftop at sunset.",
    focus: "36% 68%",
  },
  conferenceStage: {
    src: conferenceStage,
    alt: "A panel on stage beside a University Blockchain Conference banner.",
    focus: "62% 50%",
  },
  clubRoom: {
    src: clubRoom,
    alt: "A large group of club members in matching club shirts.",
    focus: "50% 45%",
  },
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
