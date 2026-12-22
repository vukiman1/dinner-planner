import { DishTag, QUICK_DISH_MAX_MINUTES } from '@dinner-planner/shared/dish'
import type { ReactElement } from 'react'
import { ToggleChip } from '@/components/ui/ToggleChip'
import { DISH_TAG_LABELS } from '@/config/dish-labels'
import { toggleItem } from '@/lib/toggle-item'

const SELECTABLE_TAGS = Object.values(DishTag).filter((tag) => tag !== DishTag.Quick)

interface TagsFieldProps {
  readonly tags: readonly DishTag[]
  readonly onChange: (tags: readonly DishTag[]) => void
}

export function TagsField({ tags, onChange }: TagsFieldProps): ReactElement {
  return (
    <fieldset>
      <legend className="field-label">Phân loại</legend>
      <div className="flex flex-wrap gap-2">
        {SELECTABLE_TAGS.map((tag) => (
          <ToggleChip
            key={tag}
            isSelected={tags.includes(tag)}
            onToggle={() => onChange(toggleItem(tags, tag))}
          >
            {DISH_TAG_LABELS[tag]}
          </ToggleChip>
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        Món từ {QUICK_DISH_MAX_MINUTES} phút trở xuống được tự gắn "{DISH_TAG_LABELS[DishTag.Quick]}".
      </p>
    </fieldset>
  )
}
