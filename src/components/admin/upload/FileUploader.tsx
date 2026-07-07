import { useMemo, useState } from 'react'
import { Upload, X, RotateCcw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/admin/upload/ProgressShim'
import type { UploadFile } from '@/types/admin'

type FileUploaderProps = {
  accept?: string
  multiple?: boolean
  onChange?: (files: UploadFile[]) => void
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function FileUploader({ accept, multiple, onChange }: FileUploaderProps) {
  const [files, setFiles] = useState<UploadFile[]>([])

  const updateFiles = (nextFiles: UploadFile[]) => {
    setFiles(nextFiles)
    onChange?.(nextFiles)
  }

  const hasFiles = useMemo(() => files.length > 0, [files])

  return (
    <div className="grid gap-3">
      <label className="grid cursor-pointer gap-2 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-center">
        <Upload className="mx-auto size-5 text-[var(--accent)]" />
        <span className="font-medium text-[var(--text-strong)]">Selecionar arquivos</span>
        <span className="text-sm text-[var(--muted)]">Preparado para imagens, PDF, documentos e arquivos gerais.</span>
        <input
          accept={accept}
          className="hidden"
          multiple={multiple}
          type="file"
          onChange={(event) => {
            const mapped = Array.from(event.target.files ?? []).map<UploadFile>((file) => ({
              id: `${file.name}-${file.lastModified}`,
              nome: file.name,
              tipo: file.type,
              tamanho: file.size,
              progresso: 100,
              status: 'success',
              previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
            }))
            updateFiles(mapped)
          }}
        />
      </label>

      {hasFiles ? (
        <div className="grid gap-3">
          {files.map((file) => (
            <article key={file.id} className="grid gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-[var(--text-strong)]">{file.nome}</p>
                  <p className="text-sm text-[var(--muted)]">{formatFileSize(file.tamanho)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" type="button" variant="ghost" onClick={() => updateFiles(files.filter((item) => item.id !== file.id))}>
                    <X className="size-4" />
                  </Button>
                  <Button size="sm" type="button" variant="ghost">
                    <RotateCcw className="size-4" />
                  </Button>
                </div>
              </div>
              {file.previewUrl ? (
                <img alt={file.nome} className="h-28 w-full rounded-[var(--radius-md)] object-cover" src={file.previewUrl} />
              ) : null}
              <Progress value={file.progresso} />
            </article>
          ))}
        </div>
      ) : null}
    </div>
  )
}
