'use client';

import { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
  showFilter?: boolean;
  className?: string;
}

export function SearchBar({
  onSearch,
  placeholder = 'Search...',
  onFilterClick,
  showFilter = true,
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={`flex gap-2 ${className}`}>
      <div className="flex-1">
        <Input
          icon="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>
      {showFilter && (
        <Button
          variant="secondary"
          icon="filter_list"
          onClick={onFilterClick}
        >
          Filters
        </Button>
      )}
      <Button variant="primary" onClick={handleSearch}>
        Search
      </Button>
    </div>
  );
}
