import { useEffect } from "react"

import type { UndoState } from "@/hooks/use-sites"

/** 撤销提示留多久。够看清、够点到，又不至于一直占着屏幕。 */
const VISIBLE_MS = 8000

/**
 * 删除或恢复默认之后浮出来的一条提示，带一个「撤销」。
 * 页面底部居中，避开右下角那排按钮；手机上抬高一点，不让它压在按钮上。
 */
export function UndoToast({
  undo,
  onUndo,
  onDismiss,
}: {
  undo: UndoState | null
  onUndo: () => void
  onDismiss: () => void
}) {
  useEffect(() => {
    if (!undo) return
    const timer = window.setTimeout(onDismiss, VISIBLE_MS)
    return () => window.clearTimeout(timer)
  }, [undo, onDismiss])

  if (!undo) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex justify-center px-4 sm:bottom-6">
      <div className="mat-panel pointer-events-auto flex items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-[12.5px] text-ink animate-in fade-in-0 slide-in-from-bottom-2 duration-200 motion-reduce:animate-none">
        <span role="status" aria-live="polite">
          {undo.message}
        </span>
        <button
          type="button"
          onClick={onUndo}
          className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-brand transition-colors hover:bg-[var(--mat-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          撤销
        </button>
      </div>
    </div>
  )
}
