
import React, { useState, useRef, useEffect } from 'react';
import { EditableTextProps } from '../types';

const EditableText: React.FC<EditableTextProps> = ({ 
  value, 
  onSave, 
  className = "", 
  type = 'text',
  prefix = "" 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    onSave(currentValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      inputRef.current?.blur();
    }
    if (e.key === 'Escape') {
      setCurrentValue(value);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    // Tighter width calculation for numbers
    const isNumeric = /^\d+$/.test(currentValue) || currentValue.includes('.');
    const charWidth = isNumeric ? 0.85 : 1;
    const width = Math.max(currentValue.length * charWidth + 0.5, 1.5);

    return (
      <input
        ref={inputRef}
        type={type === 'datetime' ? 'text' : type}
        value={currentValue}
        onChange={(e) => setCurrentValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`bg-blue-50 border border-blue-300 rounded outline-none px-0.5 inline-block ${className}`}
        style={{ width: `${width}ch` }}
      />
    );
  }

  return (
    <span 
      onClick={(e) => {
        e.stopPropagation();
        setIsEditing(true);
      }}
      className={`cursor-pointer hover:bg-black/5 transition-colors rounded px-0.5 border-b border-transparent hover:border-blue-300 ${className}`}
    >
      {prefix}{value}
    </span>
  );
};

export default EditableText;
