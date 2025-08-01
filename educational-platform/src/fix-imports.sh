#!/bin/bash

# Fix type imports to resolve TypeScript errors

# Fix imports in all files
find src/ -name "*.tsx" -o -name "*.ts" | while read file; do
  # Replace specific type imports
  sed -i 's/import { \([^}]*\) } from/import type { \1 } from/g' "$file"
  
  # Fix React import if it doesn't use React.createElement
  if ! grep -q "React\." "$file" && ! grep -q "createElement" "$file"; then
    sed -i 's/import React,/import type React,/g' "$file"
    sed -i 's/import React from/import type React from/g' "$file"
  fi
done

echo "Fixed TypeScript type imports"