export type FileKind = 'image' | 'pdf' | 'video' | 'other'

/** What the uploader needs to know about a file (a real File or a sample). */
export interface FileInfo {
  name: string
  size: number
  kind: FileKind
  /** Thumbnail URL for images and videos. */
  thumb?: string
  /** The real File, when there is one. */
  file?: File
  /** Drawn artwork for files without a picture: a moodboard collage or a colour palette. */
  art?: 'swatches' | 'palette'
}

const MB = 1024 * 1024

export const ACCEPT = '*/*'
export const LIMIT_LABEL = 'Any file type · up to 100 MB'

export function kindOf(file: File): FileKind {
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('video/')) return 'video'
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf'
  return 'other'
}

export function fromFile(file: File): FileInfo {
  const kind = kindOf(file)
  return { name: file.name, size: file.size, kind, file, thumb: kind === 'image' ? URL.createObjectURL(file) : undefined }
}

export function formatSize(bytes: number) {
  if (bytes >= MB) return `${(bytes / MB).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** "1.6 of 4.2 MB" while a file is going up. */
export function formatSent(fraction: number, bytes: number) {
  if (bytes >= MB) return `${((bytes * fraction) / MB).toFixed(1)} of ${(bytes / MB).toFixed(1)} MB`
  return `${Math.round((bytes * fraction) / 1024)} of ${Math.max(1, Math.round(bytes / 1024))} KB`
}

export const extOf = (name: string) => (name.split('.').pop() ?? '').toUpperCase().slice(0, 4)
