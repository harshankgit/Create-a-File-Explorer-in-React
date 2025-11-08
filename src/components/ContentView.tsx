import React from 'react';
import { File, Folder } from 'lucide-react';
import type { FileSystemItem } from '../types/fileSystem';

interface ContentViewProps {
  selectedItem: FileSystemItem | null;
}

export const ContentView: React.FC<ContentViewProps> = ({ selectedItem }) => {
  if (!selectedItem) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <p>Select a file or folder to view details</p>
      </div>
    );
  }

  if (selectedItem.type === 'folder') {
    return (
      <div className="h-full p-6">
        <div className="flex items-center gap-3 mb-6">
          <Folder size={32} className="text-yellow-600" />
          <div>
            <h2 className="text-2xl font-semibold">{selectedItem.name}</h2>
            <p className="text-gray-600 text-sm">Folder</p>
          </div>
        </div>

        {selectedItem.children && selectedItem.children.length > 0 ? (
          <div>
            <h3 className="text-lg font-medium mb-3">Contents ({selectedItem.children.length} items)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {selectedItem.children.map((child) => (
                <div
                  key={child.id}
                  className="flex items-center gap-2 p-3 border border-gray-300 rounded hover:bg-gray-50"
                >
                  {child.type === 'folder' ? (
                    <Folder size={20} className="text-yellow-600" />
                  ) : (
                    <File size={20} className="text-gray-600" />
                  )}
                  <span className="text-sm truncate">{child.name}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">This folder is empty</p>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 p-6 border-b border-gray-300">
        <File size={32} className="text-gray-600" />
        <div>
          <h2 className="text-2xl font-semibold">{selectedItem.name}</h2>
          <p className="text-gray-600 text-sm">File</p>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-auto">
        <div className="bg-gray-50 border border-gray-300 rounded p-4">
          <pre className="text-sm font-mono whitespace-pre-wrap">
            {selectedItem.content || 'No content available'}
          </pre>
        </div>
      </div>
    </div>
  );
};
