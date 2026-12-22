import clsx from 'clsx'
import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { NavigationIcon } from '@/components/layout/NavigationIcon'
import { NAVIGATION_TABS } from '@/config/navigation-tabs'

interface BottomNavbarProps {
  readonly activeTabIndex: number
}

export function BottomNavbar({ activeTabIndex }: BottomNavbarProps): ReactElement {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="glass-navbar sticky bottom-navbar-bottom mx-5 mb-navbar-bottom rounded-full p-1"
    >
      <div className="relative flex">
        <span
          aria-hidden
          style={{
            width: `${100 / NAVIGATION_TABS.length}%`,
            transform: `translateX(${activeTabIndex * 100}%)`,
          }}
          className="absolute inset-y-0 left-0 rounded-full border border-white/25 bg-glass-active transition-transform duration-(--duration-navigation) ease-smooth motion-reduce:transition-none"
        />
        {NAVIGATION_TABS.map(({ path, label, iconPath }, index) => {
          const isActive = index === activeTabIndex
          return (
            <Link
              key={path}
              to={path}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'group relative flex aspect-[85/60] max-h-15 flex-1 items-center justify-center rounded-full',
                isActive ? 'text-brand' : 'text-ink',
              )}
            >
              <NavigationIcon
                path={iconPath}
                className={clsx(
                  'h-auto w-1/3 max-w-7 transition-transform duration-150 group-active:scale-85 motion-reduce:transition-none',
                  isActive && 'animate-tab-pop motion-reduce:animate-none',
                )}
              />
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
