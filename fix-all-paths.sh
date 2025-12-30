#!/bin/bash

echo "🔧 Исправляю ВСЕ импорты с ../features/ на ../../features/"

# 1. ingredients-category.tsx
sed -i '' "s|from '../features/|from '../../features/|g" src/components/ingredients-category/ingredients-category.tsx

# 2. Все файлы в pages/
find src/pages -name "*.ts" -o -name "*.tsx" | while read file; do
  sed -i '' "s|from '../features/|from '../../features/|g" "$file"
done

echo "✅ Готово!"
echo ""
echo "Проверяем изменения:"
grep -r "from '../../features/" src/components/ src/pages/ | head -10
