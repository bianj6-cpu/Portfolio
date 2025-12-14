
export interface Project {
  id: string;
  title: string;
  category: string;
  group: string; // New field for broad categorization (Internet, Film, AIGC)
  client: string;
  year: string;
  location: string;
  services: string[];
  description: string;
  thumbnail: string;
  images: {
    url?: string; // Optional for single image
    urls?: string[]; // Optional for multiple images side-by-side or stacked
    aspect: 'square' | 'landscape' | 'portrait';
    align?: 'left' | 'right' | 'center'; // Optional alignment override
    layout?: 'row' | 'col' | 'stack' | 'grid' | 'infinite-zoom' | 'vertical-deck' | 'horizontal-strip' | 'neural-helix'; // Optional layout direction for multiple images
    caption?: string;
  }[];
}

export type Category = string;