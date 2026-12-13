/**
 * Real upload transport for TmpfilesAPI: one multipart POST per file to this
 * project's own /api/upload route (which proxies to tmpfiles.org), with real
 * XMLHttpRequest upload progress. No timers, no fake URLs.
 *
 * The queue calls uploadFile(info, onProgress, signal); info.file is the real
 * File picked by the user. The expiry is set by the upload panel's pills via
 * setUploadExpireSeconds() before files are dropped.
 */

/** tmpfiles.org guest cap: 100 MB per file. */
export const MAX_BYTES = 100 * 1024 * 1024
/** XHR timeout: the server round-trip includes tmpfiles' own upload + link resolve. */
const TIMEOUT_MS = 180_000

export interface UploadTarget {
  name: string
  size: number
  /** The real File, present for user-picked files. */
  file?: File
}

export interface UploadResult {
  /** Share URL: the direct /dl/ link when tmpfiles resolved one, else the preview page. */
  url: string
  directUrl?: string
  pageUrl?: string
}

export class UploadError extends Error {
  constructor(
    message: string,
    public code: 'connection_lost' | 'aborted',
  ) {
    super(message)
  }
}

/** Expiry (seconds) for the next uploads; the panel's pills keep this in sync. */
let expireSeconds = 3600
export function setUploadExpireSeconds(seconds: number) {
  expireSeconds = Math.min(172800, Math.max(60, Math.floor(seconds) || 3600))
}

/** A test hook for the retry flow: the next upload drops at this fraction (once). */
let dropNext: number | null = null
export function simulateDropout(at = 0.62) {
  dropNext = at
}

/** No persistent connection to reset; just clears the pending dropout. */
export function resetUploadService() {
  dropNext = null
}

export function uploadFile(
  file: UploadTarget,
  onProgress: (fraction: number) => void,
  signal?: AbortSignal,
): Promise<UploadResult> {
  const real = file.file
  if (!real) return Promise.reject(new UploadError('No file data to upload', 'connection_lost'))
  if (signal?.aborted) return Promise.reject(new UploadError('Upload cancelled', 'aborted'))

  return new Promise((resolve, reject) => {
    const form = new FormData()
    form.set('file', real, real.name)
    form.set('expireSeconds', String(expireSeconds))

    const xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/upload')
    xhr.timeout = TIMEOUT_MS
    xhr.responseType = 'json'

    let settled = false
    const fail = (err: UploadError) => {
      if (settled) return
      settled = true
      reject(err)
    }
    const abort = () => {
      xhr.abort()
      fail(new UploadError('Upload cancelled', 'aborted'))
    }
    signal?.addEventListener('abort', abort, { once: true })

    xhr.upload.onprogress = (e) => {
      if (!e.lengthComputable || e.total === 0) return
      const p = e.loaded / e.total
      // dropout hook: drop the connection part-way so the Retry flow can be tried
      if (dropNext !== null && p >= dropNext) {
        dropNext = null
        xhr.abort()
        fail(new UploadError('Connection lost', 'connection_lost'))
        return
      }
      onProgress(p)
    }
    xhr.onload = () => {
      signal?.removeEventListener('abort', abort)
      if (settled) return
      settled = true
      const data = xhr.response as { ok?: boolean; shareUrl?: string; directUrl?: string; pageUrl?: string; error?: string } | null
      if (xhr.status >= 200 && xhr.status < 300 && data?.ok && data.shareUrl) {
        onProgress(1)
        resolve({ url: data.shareUrl, directUrl: data.directUrl, pageUrl: data.pageUrl })
      } else {
        reject(new UploadError(data?.error || `Upload failed (HTTP ${xhr.status})`, 'connection_lost'))
      }
    }
    xhr.onerror = () => {
      signal?.removeEventListener('abort', abort)
      fail(new UploadError('Connection lost', 'connection_lost'))
    }
    xhr.ontimeout = () => {
      signal?.removeEventListener('abort', abort)
      fail(new UploadError('Upload timed out — tmpfiles.org is slow right now', 'connection_lost'))
    }
    xhr.onabort = () => {
      signal?.removeEventListener('abort', abort)
      fail(new UploadError('Upload cancelled', 'aborted'))
    }
    xhr.send(form)
  })
}

/** tmpfiles.org has no server-side processing step after the bytes land. */
export function finalizeUploads(): Promise<void> {
  return Promise.resolve()
}
