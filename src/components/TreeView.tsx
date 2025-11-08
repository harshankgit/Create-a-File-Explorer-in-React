import React from 'react';
import type { FileSystemItem } from '../types/fileSystem';
import { TreeItem } from './TreeItem';

interface TreeViewProps {
  data: FileSystemItem;
  onSelect: (item: FileSystemItem) => void;
  selectedId: string | null;
  onRename: (id: string, newName: string) => void;
  onDelete: (id: string) => void;
  onCreateNew: (parentId: string, type: 'file' | 'folder') => void;
  onMoveItem: (itemId: string, newParentId: string) => void;
}

export const TreeView: React.FC<TreeViewProps> = ({
  data,
  onSelect,
  selectedId,
  onRename,
  onDelete,
  onCreateNew,
  onMoveItem,
}) => {
  return (
    <div className="h-full overflow-auto p-2">
      {data.children?.map((item) => (
        <TreeItem
          key={item.id}
          item={item}
          onSelect={onSelect}
          selectedId={selectedId}
          onRename={onRename}
          onDelete={onDelete}
          onCreateNew={onCreateNew}
          onMoveItem={onMoveItem}
        />
      ))}
    </div>
  );
};
