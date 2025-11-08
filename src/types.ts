export interface FileSystemItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileSystemItem[];
  parentId: string | null;
  content?: string;
  expanded?: boolean;
  createdAt: Date;
  updatedAt: Date;
}