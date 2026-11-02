import { saveOffline } from './offline'

export function syncOnReconnect(refresh: () => Promise<void>): () => void {
  const onOnline = async () => {
    await refresh()
  }
  window.addEventListener('online', onOnline)
  return () => window.removeEventListener('online', onOnline)
}

export { saveOffline }
