import React from 'react';
import { Search, Plus, FolderPlus } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateFile: () => void;
  onCreateFolder: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onCreateFile,
  onCreateFolder,
}) => {
  return (
    <header className="bg-white border-b border-gray-300 px-6 py-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">File Explorer</h1>
          <p className="text-xs text-gray-500">Project created by Harshank</p>
        </div>

        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="flex items-center gap-2 flex-1 bg-gray-100 rounded px-3 py-2">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search files and folders..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onCreateFile}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            title="Create new file in root"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">File</span>
          </button>
          <button
            onClick={onCreateFolder}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
            title="Create new folder in root"
          >
            <FolderPlus size={18} />
            <span className="hidden sm:inline">Folder</span>
          </button>
        </div>
      </div>
    </header>
  );
};
