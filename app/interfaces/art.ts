export type ArtRecord = {
  id: number;
  title: string;
  dated: string;
  primaryimageurl: string | null;
  people?: { name: string }[];
  culture?: string | null;
};

export type ArtApiResponse = {
  error?: string;
  records?: ArtRecord[];
};