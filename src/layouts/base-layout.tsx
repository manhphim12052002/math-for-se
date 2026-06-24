import { Outlet } from 'react-router'
import { SearchDialog } from '@/components/common/search-dialog'
import { SiteHeader } from '@/components/common/site-header'

export function BaseLayout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
      <SearchDialog />
    </>
  )
}
