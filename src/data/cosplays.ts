export type CosplayMedia =
  | { kind: 'photo'; src: string; alt: string }
  | { kind: 'drive-video'; fileId: string; title: string };

export interface CosplayEntry {
  id: string;
  title: string;
  subtitle: string;
  thumb: string;
  href?: string;
  media: CosplayMedia[];
}

export const driveVideoThumbnail = (fileId: string) =>
  `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;

export const driveVideoPreviewUrl = (fileId: string) =>
  `https://drive.google.com/file/d/${fileId}/preview`;

export const driveVideoViewUrl = (fileId: string) =>
  `https://drive.google.com/file/d/${fileId}/view`;

export const cosplayEntries: CosplayEntry[] = [
  {
    id: 'hidan',
    title: 'Hidan',
    subtitle: 'Instagram',
    thumb: '/hidan-cosplay.webp',
    href: 'https://www.instagram.com/p/DVHZIMIDf9i',
    media: [
      { kind: 'photo', src: '/hidan-cosplay.webp', alt: 'Hidan cosplay' },
    ],
  },
  {
    id: 'scorpion',
    title: 'Scorpion',
    subtitle: '4 photos',
    thumb: '/cosplay/scorpion-01.webp',
    media: [
      { kind: 'photo', src: '/cosplay/scorpion-01.webp', alt: 'Scorpion cosplay 1' },
      { kind: 'photo', src: '/cosplay/scorpion-02.webp', alt: 'Scorpion cosplay 2' },
      { kind: 'photo', src: '/cosplay/scorpion-03.webp', alt: 'Scorpion cosplay 3' },
      { kind: 'photo', src: '/cosplay/scorpion-04.webp', alt: 'Scorpion cosplay 4' },
    ],
  },
  {
    id: 'skeleton-ninja',
    title: 'Skeleton Ninja',
    subtitle: '3 photos · 10 videos',
    thumb: '/cosplay/skeleton-ninja-03.webp',
    media: [
      { kind: 'photo', src: '/cosplay/skeleton-ninja-01.webp', alt: 'Skeleton Ninja cosplay 1' },
      { kind: 'photo', src: '/cosplay/skeleton-ninja-02.webp', alt: 'Skeleton Ninja cosplay 2' },
      { kind: 'photo', src: '/cosplay/skeleton-ninja-03.webp', alt: 'Skeleton Ninja cosplay 3' },
      { kind: 'drive-video', fileId: '1QYLbEiw5aoqZQ8ZXoCujHwcGL9Sgb6Wu', title: 'Skeleton Ninja video 1' },
      { kind: 'drive-video', fileId: '11L08n6pQY7hLWXzDjJAYAETiPp9w10A_', title: 'Skeleton Ninja video 2' },
      { kind: 'drive-video', fileId: '1WYKQ7qVOquqh9IYRzwhWUBNdQbN64R9l', title: 'Skeleton Ninja video 3' },
      { kind: 'drive-video', fileId: '1RsNKpIz7SN-pwMDIdOD3vcg0RXH2RUe_', title: 'Skeleton Ninja video 4' },
      { kind: 'drive-video', fileId: '1CGP78hNJokYErWYgIyM9D98UB-1h57Pb', title: 'Skeleton Ninja video 5' },
      { kind: 'drive-video', fileId: '1HnY2ZZx0kqZEEP7fOxLtHlTBNLEngqO0', title: 'Skeleton Ninja video 6' },
      { kind: 'drive-video', fileId: '1QVloq_62qW_L8OR7-RFVsemkKG0X5-lI', title: 'Skeleton Ninja video 7' },
      { kind: 'drive-video', fileId: '12-nCx6NF8Bg48vskgDVlisDt9Na6jK63', title: 'Skeleton Ninja video 8' },
      { kind: 'drive-video', fileId: '1loF0iRmlhGlqzS39xIeMNpTx8GMiYfbR', title: 'Skeleton Ninja video 9' },
      { kind: 'drive-video', fileId: '16BhZJnoHK56BzrXkVCdJJ21NBBD1PgSd', title: 'Skeleton Ninja video 10' },
    ],
  },
];
