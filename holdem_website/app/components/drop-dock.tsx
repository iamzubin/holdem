import {
  ClipboardPaste,
  FileArchive,
  FileText,
  Folder,
  ImageIcon,
  Link2,
  Mail,
  MessageCircle,
  Type,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// What the shelf takes, from facts.md "What it takes".
const ITEMS: { label: string; icon: LucideIcon; tile: string }[] = [
  { label: 'Files', icon: FileText, tile: 'bg-[#f4cf4f] text-[#3b2f05]' },
  { label: 'Folders', icon: Folder, tile: 'bg-[#4f8df5] text-white' },
  { label: 'Web images', icon: ImageIcon, tile: 'bg-[#3aa76d] text-white' },
  { label: 'Links', icon: Link2, tile: 'bg-[#8fd3f4] text-[#0b3a52]' },
  { label: 'Text snippets', icon: Type, tile: 'bg-white text-ink' },
  { label: 'Outlook emails', icon: Mail, tile: 'bg-[#2a6fdb] text-white' },
  {
    label: 'Chat images',
    icon: MessageCircle,
    tile: 'bg-[#7b83eb] text-white',
  },
  {
    label: 'ZIP, 7-Zip, WinRAR',
    icon: FileArchive,
    tile: 'bg-[#ee6a3c] text-white',
  },
  {
    label: 'Paste with Ctrl+V',
    icon: ClipboardPaste,
    tile: 'bg-ink text-white',
  },
]

export function DropDock() {
  return (
    <ul
      aria-label="What you can drop on the shelf"
      className="border-hairline/70 mx-auto flex w-fit items-end gap-1.5 rounded-[22px] border bg-white/60 p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-18px_rgb(0_0_0/0.25)] backdrop-blur-xl sm:gap-2 sm:p-2.5"
    >
      {ITEMS.map(({ label, icon: Icon, tile }, i) => (
        <li
          key={label}
          className={cn(
            'dock-item group relative',
            i === ITEMS.length - 1 &&
              'before:bg-hairline ml-1 before:absolute before:top-1/2 before:-left-[5px] before:h-7 before:w-px before:-translate-y-1/2 sm:ml-1.5 sm:before:-left-[7px]',
          )}
        >
          <span
            className={cn(
              'flex size-[30px] items-center justify-center rounded-[9px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.12)] sm:size-11 sm:rounded-xl',
              tile,
            )}
          >
            <Icon className="size-4 sm:size-[22px]" strokeWidth={2} />
          </span>
          <span
            aria-hidden
            className="bg-ink pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 rounded-md px-2 py-1 text-[11px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block"
          >
            {label}
          </span>
          <span className="sr-only">{label}</span>
        </li>
      ))}
    </ul>
  )
}
