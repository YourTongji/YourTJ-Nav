import { ConfirmDialog } from "@/components/ConfirmDialog"
import type { Folder, SitesController } from "@/hooks/use-sites"

/**
 * 删除文件夹前的确认，设置面板和文件夹 tab 的右键菜单共用。
 * 按站点来源分行写清去向，最后说一句删完能撤销。
 */
export function FolderDeleteDialog({
  open,
  onOpenChange,
  folder,
  sites,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  folder: Folder | null
  sites: SitesController
}) {
  const counts = folder ? sites.folderRemoval(folder.id) : null
  const lines: string[] = []
  if (counts) {
    if (counts.ownShipped > 0) {
      lines.push(`里面的 ${counts.ownShipped} 个出厂站点会一起从导航里移除。`)
    }
    if (counts.movedIn > 0) {
      lines.push(`从别的文件夹移过来的 ${counts.movedIn} 个站点会回到原来的文件夹。`)
    }
    if (counts.added > 0) {
      lines.push(`你自建的 ${counts.added} 个站点会一起删除。`)
    }
    if (lines.length === 0) lines.push("文件夹里没有站点。")
    lines.push("删除后可以撤销。")
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={folder ? `删除文件夹「${folder.label}」？` : ""}
      lines={lines}
      confirmLabel="删除文件夹"
      onConfirm={() => {
        if (folder) sites.removeFolder(folder.id)
      }}
    />
  )
}
