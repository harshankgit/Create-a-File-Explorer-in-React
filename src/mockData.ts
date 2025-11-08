import { FileSystemItem } from './types';

export const initialFileSystem: FileSystemItem[] = [
  {
    id: '1',
    name: 'Documents',
    type: 'folder',
    parentId: null,
    expanded: true,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2023-01-15'),
    children: [
      {
        id: '1-1',
        name: 'Project Report.docx',
        type: 'file',
        parentId: '1',
        content: 'This is a sample document file.',
        createdAt: new Date('2023-01-16'),
        updatedAt: new Date('2023-01-16'),
      },
      {
        id: '1-2',
        name: 'Budget.xlsx',
        type: 'file',
        parentId: '1',
        content: 'Q1: $5000\nQ2: $7500\nQ3: $6200\nQ4: $8100',
        createdAt: new Date('2023-01-17'),
        updatedAt: new Date('2023-01-17'),
      },
      {
        id: '1-3',
        name: 'Images',
        type: 'folder',
        parentId: '1',
        expanded: false,
        createdAt: new Date('2023-01-18'),
        updatedAt: new Date('2023-01-18'),
        children: [
          {
            id: '1-3-1',
            name: 'screenshot.png',
            type: 'file',
            parentId: '1-3',
            content: 'Image data...',
            createdAt: new Date('2023-01-19'),
            updatedAt: new Date('2023-01-19'),
          }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Downloads',
    type: 'folder',
    parentId: null,
    expanded: false,
    createdAt: new Date('2023-02-01'),
    updatedAt: new Date('2023-02-01'),
    children: [
      {
        id: '2-1',
        name: 'installer.exe',
        type: 'file',
        parentId: '2',
        content: 'Executable file',
        createdAt: new Date('2023-02-02'),
        updatedAt: new Date('2023-02-02'),
      },
      {
        id: '2-2',
        name: 'archive.zip',
        type: 'file',
        parentId: '2',
        content: 'Compressed archive',
        createdAt: new Date('2023-02-03'),
        updatedAt: new Date('2023-02-03'),
      }
    ]
  },
  {
    id: '3',
    name: 'Pictures',
    type: 'folder',
    parentId: null,
    expanded: false,
    createdAt: new Date('2023-03-01'),
    updatedAt: new Date('2023-03-01'),
    children: [
      {
        id: '3-1',
        name: 'photo.jpg',
        type: 'file',
        parentId: '3',
        content: 'Photo image',
        createdAt: new Date('2023-03-02'),
        updatedAt: new Date('2023-03-02'),
      }
    ]
  },
  {
    id: '4',
    name: 'readme.txt',
    type: 'file',
    parentId: null,
    content: 'Welcome to the File Explorer!\n\nThis is a demo file explorer application built with React and TypeScript.',
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01'),
  }
];