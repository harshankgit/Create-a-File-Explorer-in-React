import { FileSystemItem } from '../types/fileSystem';

export const mockFileSystem: FileSystemItem = {
  id: 'root',
  name: 'root',
  type: 'folder',
  children: [
    {
      id: '1',
      name: 'src',
      type: 'folder',
      parentId: 'root',
      children: [
        {
          id: '1-1',
          name: 'components',
          type: 'folder',
          parentId: '1',
          children: [
            {
              id: '1-1-1',
              name: 'Header.tsx',
              type: 'file',
              parentId: '1-1',
              content: 'import React from "react";\n\nexport const Header = () => {\n  return <header>Header Component</header>;\n};'
            },
            {
              id: '1-1-2',
              name: 'Footer.tsx',
              type: 'file',
              parentId: '1-1',
              content: 'import React from "react";\n\nexport const Footer = () => {\n  return <footer>Footer Component</footer>;\n};'
            }
          ]
        },
        {
          id: '1-2',
          name: 'utils',
          type: 'folder',
          parentId: '1',
          children: [
            {
              id: '1-2-1',
              name: 'helpers.ts',
              type: 'file',
              parentId: '1-2',
              content: 'export const formatDate = (date: Date) => {\n  return date.toISOString();\n};'
            }
          ]
        },
        {
          id: '1-3',
          name: 'App.tsx',
          type: 'file',
          parentId: '1',
          content: 'import React from "react";\n\nfunction App() {\n  return <div>App</div>;\n}\n\nexport default App;'
        }
      ]
    },
    {
      id: '2',
      name: 'public',
      type: 'folder',
      parentId: 'root',
      children: [
        {
          id: '2-1',
          name: 'index.html',
          type: 'file',
          parentId: '2',
          content: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>App</title>\n  </head>\n  <body>\n    <div id="root"></div>\n  </body>\n</html>'
        },
        {
          id: '2-2',
          name: 'favicon.ico',
          type: 'file',
          parentId: '2',
          content: 'Binary file'
        }
      ]
    },
    {
      id: '3',
      name: 'package.json',
      type: 'file',
      parentId: 'root',
      content: '{\n  "name": "my-app",\n  "version": "1.0.0",\n  "dependencies": {\n    "react": "^18.0.0"\n  }\n}'
    },
    {
      id: '4',
      name: 'README.md',
      type: 'file',
      parentId: 'root',
      content: '# My Project\n\nThis is a sample project.'
    }
  ]
};
