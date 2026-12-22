import type { ReactElement } from 'react'
import { Outlet } from 'react-router-dom'
import { BottomNavbar } from '@/components/layout/BottomNavbar'

export function TabLayout(): ReactElement {
  return (
    <>
      <Outlet />
      <BottomNavbar />
    </>
  )
}
