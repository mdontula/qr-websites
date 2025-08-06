export interface Website {
  id: string;
  title: string;
  description: string;
  url: string;
  category: Category;
  icon?: string;
}

export type Category = 
  | 'learning'
  | 'tech'
  | 'finance'
  | 'travel'
  | 'food'
  | 'sports'
  | 'games';

export type ViewMode = 'grid' | 'list';

export interface CategoryData {
  id: Category;
  name: string;
  icon: string;
  color: string;
}
