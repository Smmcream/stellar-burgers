#!/bin/bash

echo "🔧 Исправляем TypeScript ошибки в Input компонентах..."

# Массив файлов и строк для исправления
declare -A fixes=(
  ["src/components/ui/pages/forgot-password/forgot-password.tsx"]="23"
  ["src/components/ui/pages/login/login.tsx"]="29"
  ["src/components/ui/pages/profile/profile.tsx"]="28 41 54"
  ["src/components/ui/pages/register/register.tsx"]="31 43"
  ["src/components/ui/pages/reset-password/reset-password.tsx"]="35"
)

for file in "${!fixes[@]}"; do
  if [ -f "$file" ]; then
    echo "Исправляю $file"
    
    # Для каждой строки в файле
    for line in ${fixes[$file]}; do
      # Находим строку с <Input и добавляем недостающие пропсы
      sed -i '' "${line}s|<Input|<Input onPointerEnterCapture={() => {}} onPointerLeaveCapture={() => {}} |" "$file"
    done
  else
    echo "⚠️  Файл не найден: $file"
  fi
done

echo ""
echo "✅ TypeScript ошибки должны быть исправлены"
echo "Проверяем..."
npx tsc --noEmit 2>&1 | grep -c "error TS2739" | xargs echo "Осталось ошибок:"
