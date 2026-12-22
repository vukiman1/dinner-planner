import { CarrotIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { EmptyState } from '@/components/ui/EmptyState'

export function IngredientsPage(): ReactElement {
  return (
    <Page title="Tìm món từ nguyên liệu">
      <EmptyState
        icon={CarrotIcon}
        title="Đang xây dựng"
        description="Bạn sẽ nhập nguyên liệu đang có để xem nấu được món gì."
      />
    </Page>
  )
}
