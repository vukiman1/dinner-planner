import { CalendarDotsIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { EmptyState } from '@/components/ui/EmptyState'

export function WeekPage(): ReactElement {
  return (
    <Page title="Lịch tuần">
      <EmptyState
        icon={CalendarDotsIcon}
        title="Chưa có bữa nào"
        description="Các bữa đã lên lịch trong tuần sẽ hiện ở đây."
      />
    </Page>
  )
}
