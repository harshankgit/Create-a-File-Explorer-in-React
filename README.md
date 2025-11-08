# File Explorer Application

A React-based file explorer application that allows users to navigate through directories, view files, and perform basic file operations like create, delete, and rename.

## Features

- **Tree View Navigation**: Browse through folders in a hierarchical structure
- **File Operations**: Create, rename, and delete files and folders
- **File Content Viewing**: View and edit file content
- **Drag and Drop**: Reorganize files and folders by dragging
- **Search Functionality**: Quickly find files and folders
- **Responsive Design**: Works on different screen sizes
- **Context Menus**: Right-click for quick access to operations

## How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## How to Use

1. **Navigate**: Click on folders to expand/collapse them
2. **Select Items**: Click on any file or folder to view details in the right panel
3. **Create Items**: Use the "New File" or "New Folder" buttons or right-click context menu
4. **Rename Items**: Right-click an item and select "Rename" or click directly on the name
5. **Delete Items**: Right-click an item and select "Delete"
6. **Search**: Use the search bar at the top to find specific files/folders
7. **Drag and Drop**: Drag files/folders to move them to different locations

## Technologies Used

- React (with TypeScript)
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)

## Project Structure

```
src/
├── components/     # React components
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── data/           # Mock data
├── context/        # React context providers
├── App.tsx         # Main application component
└── main.tsx        # Entry point
```

## Functionality Details

- **File System Structure**: Represented as a JSON tree structure
- **State Management**: Uses React's useState and custom hooks for state management
- **Error Handling**: Validates operations and shows appropriate error messages
- **Performance**: Optimized rendering for large directory structures

## Customization

You can customize the application by:
- Modifying the mock data in `src/data/mockFileSystem.ts`
- Adjusting the styling in the component files
- Extending the functionality in the hooks

## License

This project is created for demonstration purposes.