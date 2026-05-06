import { useState, useMemo, useRef, useEffect } from 'react'
import { Search, ChevronDown } from '@carbon/icons-react'
import { Button } from '@carbon/react'

export type SearchableSelectOption = {
  id: string
  text: string
}

type SearchableSelectProps = {
  value: string
  options: SearchableSelectOption[]
  onChange: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  disabled?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function SearchableSelect({
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search...',
  disabled = false,
  className = '',
  size = 'sm',
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [dropdownPosition, setDropdownPosition] = useState<'bottom' | 'top'>('bottom')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) {
      return options
    }
    
    const query = searchQuery.toLowerCase()
    return options.filter((option) => 
      option.id.toLowerCase().includes(query) || 
      option.text.toLowerCase().includes(query)
    )
  }, [options, searchQuery])

  const selectedOption = useMemo(() => {
    return options.find((option) => option.id === value) || null
  }, [options, value])

  // Calculate dropdown position based on available space
  useEffect(() => {
    if (isOpen && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const spaceBelow = viewportHeight - containerRect.bottom
      const spaceAbove = containerRect.top
      
      // Estimate dropdown height (max-h-80 = 20rem = 320px, plus some padding)
      const estimatedDropdownHeight = 320
      const minSpaceRequired = 200 // Minimum space needed to show dropdown comfortably
      
      // If not enough space below but enough space above, show on top
      if (spaceBelow < minSpaceRequired && spaceAbove > estimatedDropdownHeight) {
        setDropdownPosition('top')
      } else {
        setDropdownPosition('bottom')
      }
    }
  }, [isOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Focus search input when opening
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 0)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSelect = (option: SearchableSelectOption) => {
    onChange(option.id)
    setIsOpen(false)
    setSearchQuery('')
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <Button
        kind="ghost"
        size={size}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full max-w-full justify-between border border-gray-300 bg-white hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="flex-1 text-left overflow-hidden text-ellipsis whitespace-nowrap">
          {selectedOption ? selectedOption.text : value || placeholder}
        </span>
        <ChevronDown 
          size={16} 
          className={`ml-2 shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </Button>

      {isOpen && (
        <div
          ref={dropdownRef}
          className={`absolute left-0 right-0 z-50 bg-white border border-gray-300 shadow-lg max-h-80 flex flex-col overflow-hidden ${
            dropdownPosition === 'top'
              ? 'bottom-full mb-1'
              : 'top-full mt-1'
          }`}
        >
          <div className="relative p-2 border-b border-gray-200 bg-gray-50">
            <Search 
              size={16} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div className="flex-1 overflow-y-auto max-h-64">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                    option.id === value 
                      ? 'bg-primary-100 text-primary-900 font-semibold' 
                      : 'text-gray-900'
                  }`}
                >
                  {option.text}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-center text-sm text-gray-500">
                No results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

