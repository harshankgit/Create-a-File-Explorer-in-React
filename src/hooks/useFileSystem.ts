import { useState } from 'react';
import { FileSystemItem } from '../types/fileSystem';

export const useFileSystem = (initialData: FileSystemItem) => {
  const [fileSystem, setFileSystem] = useState<FileSystemItem>(initialData);
  const [error, setError] = useState<string | null>(null);

  const findItemById = (
    items: FileSystemItem,
    id: string
  ): FileSystemItem | null => {
    if (items.id === id) return items;
    if (items.children) {
      for (const child of items.children) {
        const found = findItemById(child, id);
        if (found) return found;
      }
    }
    return null;
  };

  const removeItemById = (
    items: FileSystemItem,
    id: string
  ): FileSystemItem => {
    if (items.children) {
      return {
        ...items,
        children: items.children
          .filter((child) => child.id !== id)
          .map((child) => removeItemById(child, id)),
      };
    }
    return items;
  };

  const updateItemById = (
    items: FileSystemItem,
    id: string,
    updates: Partial<FileSystemItem>
  ): FileSystemItem => {
    if (items.id === id) {
      return { ...items, ...updates };
    }
    if (items.children) {
      return {
        ...items,
        children: items.children.map((child) =>
          updateItemById(child, id, updates)
        ),
      };
    }
    return items;
  };

  const addItemToParent = (
    items: FileSystemItem,
    parentId: string,
    newItem: FileSystemItem
  ): FileSystemItem => {
    if (items.id === parentId) {
      return {
        ...items,
        children: [...(items.children || []), newItem],
      };
    }
    if (items.children) {
      return {
        ...items,
        children: items.children.map((child) =>
          addItemToParent(child, parentId, newItem)
        ),
      };
    }
    return items;
  };

  const renameItem = (id: string, newName: string) => {
    if (!newName.trim()) {
      setError('Name cannot be empty');
      return;
    }

    const item = findItemById(fileSystem, id);
    if (!item) {
      setError('Item not found');
      return;
    }

    // Check if an item with the same name already exists in the parent folder
    if (item.parentId) {
      const parentItem = findItemById(fileSystem, item.parentId);
      if (parentItem && parentItem.children) {
        const duplicate = parentItem.children.find(
          child => child.id !== id && child.name === newName
        );
        if (duplicate) {
          setError('An item with this name already exists in the folder');
          return;
        }
      }
    }

    setFileSystem((prev) => updateItemById(prev, id, { name: newName }));
    setError(null);
  };

  const deleteItem = (id: string) => {
    const item = findItemById(fileSystem, id);
    if (!item) {
      setError('Item not found');
      return;
    }

    // Prevent deletion of root
    if (item.id === 'root') {
      setError('Cannot delete the root folder');
      return;
    }

    setFileSystem((prev) => removeItemById(prev, id));
    setError(null);
  };

  const createNewItem = (parentId: string, type: 'file' | 'folder') => {
    const parentItem = findItemById(fileSystem, parentId);
    if (!parentItem || parentItem.type !== 'folder') {
      setError('Parent folder not found');
      return;
    }

    const timestamp = Date.now();
    const baseName = type === 'folder' ? 'New Folder' : 'newfile.txt';
    let newName = baseName;
    let counter = 1;

    // Ensure unique name
    while (parentItem.children && parentItem.children.some(child => child.name === newName)) {
      newName = type === 'folder' 
        ? `${baseName} (${counter})` 
        : `${baseName.substring(0, baseName.lastIndexOf('.'))} (${counter})${baseName.substring(baseName.lastIndexOf('.'))}`;
      counter++;
    }

    const newItem: FileSystemItem = {
      id: `new-${timestamp}`,
      name: newName,
      type,
      parentId,
      children: type === 'folder' ? [] : undefined,
      content: type === 'file' ? '' : undefined,
    };

    setFileSystem((prev) => addItemToParent(prev, parentId, newItem));
    setError(null);
  };

  const moveItem = (itemId: string, newParentId: string) => {
    const itemToMove = findItemById(fileSystem, itemId);
    const newParent = findItemById(fileSystem, newParentId);

    if (!itemToMove) {
      setError('Item to move not found');
      return;
    }

    if (!newParent || newParent.type !== 'folder') {
      setError('Target location is not a folder');
      return;
    }

    // Prevent moving an item into itself or its own children
    const isDescendant = (parent: FileSystemItem, childId: string): boolean => {
      if (parent.id === childId) return true;
      if (parent.children) {
        return parent.children.some(child => isDescendant(child, childId));
      }
      return false;
    };

    if (isDescendant(itemToMove, newParentId)) {
      setError('Cannot move an item into its own subfolder');
      return;
    }

    // Prevent moving root
    if (itemToMove.id === 'root') {
      setError('Cannot move the root folder');
      return;
    }

    // Check if item with same name already exists in destination
    if (newParent.children && newParent.children.some(child => child.name === itemToMove.name)) {
      setError('An item with this name already exists in the destination folder');
      return;
    }

    setFileSystem(prev => {
      let itemToMoveRef: FileSystemItem | null = null;

      // Find and remove item from its current location
      const removeItem = (items: FileSystemItem): FileSystemItem => {
        if (items.children) {
          const updatedChildren = items.children.filter(item => {
            if (item.id === itemId) {
              itemToMoveRef = { ...item, parentId: newParentId };
              return false;
            }
            return true;
          }).map(child => removeItem(child));
          
          return {
            ...items,
            children: [
              ...items.children.filter(item => item.id !== itemId),
              ...updatedChildren.filter(child => child.id !== itemId || child.children !== undefined)
            ]
          };
        }
        return items;
      };
      
      const updatedFileSystem = removeItem({ ...prev });

      // Add item to new location
      const addItem = (items: FileSystemItem): FileSystemItem => {
        if (items.id === newParentId && items.type === 'folder') {
          return {
            ...items,
            children: [...(items.children || []), ...(itemToMoveRef ? [itemToMoveRef] : [])]
          };
        }
        if (items.children) {
          return {
            ...items,
            children: items.children.map(child => addItem(child))
          };
        }
        return items;
      };
      
      return addItem(updatedFileSystem);
    });
    
    setError(null);
  };

  const searchItems = (query: string): FileSystemItem[] => {
    if (!query.trim()) return [];
    
    const results: FileSystemItem[] = [];
    const search = (item: FileSystemItem) => {
      if (item.name.toLowerCase().includes(query.toLowerCase())) {
        results.push(item);
      }
      if (item.children) {
        item.children.forEach(search);
      }
    };
    search(fileSystem);
    return results;
  };

  return {
    fileSystem,
    renameItem,
    deleteItem,
    createNewItem,
    moveItem,
    searchItems,
    findItemById,
    error,
  };
};
