import FinishedMark from '@/components/svg/FinishedMark'
import InProductionMark from '@/components/svg/InProductionMark'

/** Symbol-only legend (finished / in production). Words live in aria-labels. */
export default function GlobeLegend() {
  return (
    <div
      className="pointer-events-none absolute top-[100px] right-[14px] z-[210] flex flex-col gap-[6px] tablet:top-[48px] tablet:right-[120px]"
      role="group"
      aria-label="Artwork status"
    >
      <FinishedMark
        className="h-[18px] w-[14px] text-light opacity-60"
        title="Finished"
      />
      <InProductionMark
        className="h-[18px] w-[14px] text-light opacity-60"
        title="In production"
      />
    </div>
  )
}
