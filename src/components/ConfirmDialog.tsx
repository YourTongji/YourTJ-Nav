import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

/**
 * 删除和恢复默认都会改用户的数据，统一走这张卡片：
 * 标题写清楚对象，正文一行写一条后果，确认按钮重复动作，取消在左。
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  lines,
  confirmLabel,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  lines: ReactNode[]
  confirmLabel: string
  onConfirm: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent role="alertdialog" className="max-w-[23rem]">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription asChild className="mt-1.5 space-y-1 text-[12px] leading-relaxed">
          <div>
            {lines.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </DialogDescription>
        <div className="mt-4 flex justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => {
              onConfirm()
              onOpenChange(false)
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
