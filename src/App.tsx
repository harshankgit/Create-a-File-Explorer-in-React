
import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TreeView } from './components/TreeView';
import { ContentView } from './components/ContentView';
import { useFileSystem } from './hooks/useFileSystem';
import { mockFileSystem } from './data/mockFileSystem';
import { FileSystemItem } from './types/fileSystem';
import { ErrorProvider, useError } from './context/ErrorContext';
import ErrorDisplay from './components/ErrorDisplay';

const FileExplorerContent: React.FC = () => {
  const {
    fileSystem,
    renameItem,
    deleteItem,
    createNewItem,
    moveItem,
    searchItems,
    findItemById,
    error,
  } = useFileSystem(mockFileSystem);
  
  const { showError } = useError();
  const [selectedItem, setSelectedItem] = useState<FileSystemItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<FileSystemItem[]>([]);

  useEffect(() => {
    if (error) {
      showError(error);
    }
  }, [error, showError]);

  const handleSelect = (item: FileSystemItem) => {
    setSelectedItem(item);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchItems(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleCreateFile = () => {
    createNewItem('root', 'file');
  };

  const handleCreateFolder = () => {
    createNewItem('root', 'folder');
  };

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onCreateFile={handleCreateFile}
        onCreateFolder={handleCreateFolder}
      />

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-full md:w-80 border-r border-gray-300 bg-white overflow-hidden flex flex-col">
          <div className="p-3 border-b border-gray-300 bg-gray-50">
            <h2 className="font-semibold text-gray-700 text-sm">EXPLORER</h2>
          </div>

          {searchQuery.trim() && searchResults.length > 0 ? (
            <div className="flex-1 overflow-auto p-3">
              <h3 className="text-xs font-semibold text-gray-600 mb-2">
                SEARCH RESULTS ({searchResults.length})
              </h3>
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="py-2 px-3 hover:bg-gray-100 cursor-pointer rounded text-sm"
                  onClick={() => {
                    const item = findItemById(fileSystem, result.id);
                    if (item) handleSelect(item);
                  }}
                >
                  {result.name}
                </div>
              ))}
            </div>
          ) : searchQuery.trim() && searchResults.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
              No results found
            </div>
          ) : (
            <div className="flex-1 overflow-hidden">
              <TreeView
                data={fileSystem}
                onSelect={handleSelect}
                selectedId={selectedItem?.id || null}
                onRename={renameItem}
                onDelete={deleteItem}
                onCreateNew={createNewItem}
                onMoveItem={moveItem}
              />
            </div>
          )}
        </aside>

        <main className="flex-1 bg-white overflow-hidden">
          <ContentView selectedItem={selectedItem} />
        </main>
      </div>
    </>
  );
};

function App() {
  return (
    <ErrorProvider>
      <div className="h-screen flex flex-col bg-gray-50">
        <FileExplorerContent />
        <ErrorDisplay />
      </div>
    </ErrorProvider>
  );
}

export default App;
