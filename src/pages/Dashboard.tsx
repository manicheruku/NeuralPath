import { Hero } from '@/features/dashboard/Hero'
import { Stats } from '@/features/dashboard/Stats'
import { RouteIndex } from '@/features/dashboard/RouteIndex'
import { CurrentProject, RevisionQueue, UpNext } from '@/features/dashboard/Sidebar'

export function Dashboard() {
  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-16">
      <Hero />
      <Stats />
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <RouteIndex />
        </div>
        <aside className="space-y-10 lg:col-span-4" aria-label="Study queue">
          <UpNext />
          <RevisionQueue />
          <CurrentProject />
        </aside>
      </div>
    </div>
  )
}
