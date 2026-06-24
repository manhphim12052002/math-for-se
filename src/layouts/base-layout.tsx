import { Outlet } from 'react-router'
import { SearchDialog } from '@/components/common/search-dialog'

export function BaseLayout() {
  return (
    <>
      <Outlet />
      <SearchDialog />
    </>
  )
}
