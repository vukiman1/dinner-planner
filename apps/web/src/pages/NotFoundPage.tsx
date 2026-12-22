import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { Page } from '@/components/layout/Page'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { EmptyState } from '@/components/ui/EmptyState'
import { ROUTE_PATHS } from '@/config/route-paths'

export function NotFoundPage(): ReactElement {
  return (
    <Page title="Không tìm thấy trang">
      <EmptyState
        icon={MagnifyingGlassIcon}
        title="Đường dẫn không đúng"
        description="Trang này không tồn tại hoặc đã được đổi."
        action={<ButtonLink to={ROUTE_PATHS.today}>Về Hôm nay</ButtonLink>}
      />
    </Page>
  )
}
