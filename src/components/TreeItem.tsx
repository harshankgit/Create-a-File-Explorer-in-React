import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from 'lucide-react';
import type { FileSystemItem } from '../types/fileSystem';

interface TreeItemProps {
  item: FileSystemItem;
  onSelect: (item: FileSystemItem) => void;
  selectedId: string | null;
  onRename: (id: string, newName: string) => void;
  onDelete: (id: string) => void;
  onCreateNew: (parentId: string, type: 'file' | 'folder') => void;
  onMoveItem: (itemId: string, newParentId: string) => void;
}

export const TreeItem: React.FC<TreeItemProps> = ({
  item,
  onSelect,
  selectedId,
  onRename,
  onDelete,
  onCreateNew,
  onMoveItem,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [showContextMenu, setShowContextMenu] = useState(false);

  const isSelected = selectedId === item.id;

  const handleToggle = () => {
    if (item.type === 'folder') {
      setIsExpanded(!isExpanded);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(item);
    if (item.type === 'folder') {
      handleToggle();
    }
  };

  const handleRename = () => {
    if (editName.trim() && editName !== item.name) {
      onRename(item.id, editName.trim());
    }
    setIsEditing(false);
    setShowContextMenu(false);
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${item.name}?`)) {
      onDelete(item.id);
    }
    setShowContextMenu(false);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowContextMenu(!showContextMenu);
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', item.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    
    // Prevent dropping item into itself or its own children
    if (draggedId === item.id) return;
    
    // Only allow dropping into folders
    if (item.type === 'folder') {
      onMoveItem(draggedId, item.id);
      setShowContextMenu(false);
    }
  };

  return (
    <div className="select-none">
      <div
        className={`flex items-center gap-1 py-1 px-2 hover:bg-gray-200 cursor-pointer rounded ${
          isSelected ? 'bg-blue-100' : ''
        }`}
        onClick={handleClick}
        onContextMenu={handleContextMenu}
        draggable={item.type === 'folder' || item.type === 'file'}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span className="flex items-center justify-center w-4 h-4" onClick={(e) => {
          e.stopPropagation();
          handleToggle();
        }}>
          {item.type === 'folder' && (
            isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />
          )}
        </span>

        <span className="flex items-center justify-center w-4 h-4">
          {item.type === 'folder' ? (
            isExpanded ? <FolderOpen size={16} className="text-yellow-600" /> : <Folder size={16} className="text-yellow-600" />
          ) : (
            <File size={16} className="text-gray-600" />
          )}
        </span>

        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleRename();
              if (e.key === 'Escape') {
                setEditName(item.name);
                setIsEditing(false);
              }
            }}
            className="flex-1 px-1 border border-blue-500 rounded outline-none text-sm"
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="flex-1 text-sm">{item.name}</span>
        )}
      </div>

      {showContextMenu && (
        <div className="absolute bg-white border border-gray-300 rounded shadow-lg z-50 py-1 text-sm">
          {item.type === 'folder' && (
            <>
              <button
                className="w-full px-4 py-1 hover:bg-gray-100 text-left"
                onClick={(e) => {
                  e.stopPropagation();
                  onCreateNew(item.id, 'file');
                  setShowContextMenu(false);
                }}
              >
                New File
              </button>
              <button
                className="w-full px-4 py-1 hover:bg-gray-100 text-left"
                onClick={(e) => {
                  e.stopPropagation();
                  onCreateNew(item.id, 'folder');
                  setShowContextMenu(false);
                }}
              >
                New Folder
              </button>
              <div className="border-t border-gray-200 my-1"></div>
            </>
          )}
          <button
            className="w-full px-4 py-1 hover:bg-gray-100 text-left"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
              setShowContextMenu(false);
            }}
          >
            Rename
          </button>
          <button
            className="w-full px-4 py-1 hover:bg-gray-100 text-left text-red-600"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      )}

      {item.type === 'folder' && isExpanded && item.children && (
        <div className="ml-4">
          {item.children.map((child) => (
            <TreeItem
              key={child.id}
              item={child}
              onSelect={onSelect}
              selectedId={selectedId}
              onRename={onRename}
              onDelete={onDelete}
              onCreateNew={onCreateNew}
              onMoveItem={onMoveItem}
            />
          ))}
        </div>
      )}
    </div>
  );
};
