import React, { createContext, useContext, useEffect, useState } from 'react'
import styles from './loader.module.scss'
import { setupInterceptors } from '../../api/apiClient'

export type LoaderVariant = 'spinner' | 'progress'
type LoaderMode = 'auto' | 'manual'

interface LoaderContextType {
  loading: boolean
  message: string
  variant: LoaderVariant
  showLoader: (opts?: { message?: string; variant?: LoaderVariant }) => void
  hideLoader: () => void
}

const LoaderContext = createContext<LoaderContextType | null>(null)

export const LoaderProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('Loading...')
  const [variant, setVariant] = useState<LoaderVariant>('spinner')
  const [mode, setMode] = useState<LoaderMode>('auto')

  const [dotCount, setDotCount] = useState(0)

  useEffect(() => {
    if (!loading) {
      setDotCount(3) // reset to default
      return
    }
  
    const interval = setInterval(() => {
      setDotCount(prev => (prev % 3) + 1) // 1 → 2 → 3 → 1
    }, 500)
  
    return () => clearInterval(interval)
  }, [loading])

  const animatedMessage = `${message.replace(/\.*$/, '')}${'.'.repeat(
    dotCount
  )}`

  useEffect(() => {
    setupInterceptors(val => {
      // ❌ interceptor must NOT override manual loader
      if (mode === 'auto') {
        setLoading(val)
      }
    })
  }, [mode])

  const showLoader = (opts?: { message?: string; variant?: LoaderVariant }) => {
    setMode('manual')
    setMessage(opts?.message || 'Loading...')
    setVariant(opts?.variant || 'spinner')
    setLoading(true)
  }

  const hideLoader = () => {
    setLoading(false)
    setMode('auto')
    setMessage('Loading...')
    setVariant('spinner')
  }

  return (
    <LoaderContext.Provider
      value={{ loading, message, variant, showLoader, hideLoader }}
    >
      {children}

      {loading && (
        <div className={styles.globalLoader}>
          <h4>
            <b>CHECKSPEC</b>
          </h4>

          {variant === 'spinner' ? (
            <img
              src='/checkspec-icon.svg'
              className={styles.loaderImage}
              alt='loading'
            />
          ) : (
            <div className={styles.progressBar} />
          )}

          <p>{animatedMessage}</p>
        </div>
      )}
    </LoaderContext.Provider>
  )
}

export const useLoader = () => {
  const ctx = useContext(LoaderContext)
  if (!ctx) throw new Error('useLoader must be used inside LoaderProvider')
  return ctx
}
