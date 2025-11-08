export type FileSystemItemType = 'file' | 'folder';

export interface FileSystemItem {
  id: string;
  name: string;
  type: FileSystemItemType;
  children?: FileSystemItem[];
  content?: string;
  parentId?: string;
}
