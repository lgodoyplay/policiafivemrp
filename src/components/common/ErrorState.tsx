import { Button } from '@/components/ui/button'

type ErrorStateProps = {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-red-300/40 bg-red-500/10 p-5">
      <p className="text-sm text-red-200">{message}</p>
      {onRetry && (
        <Button className="mt-3" onClick={onRetry} variant="secondary">
          Tentar novamente
        </Button>
      )}
    </div>
  )
}
