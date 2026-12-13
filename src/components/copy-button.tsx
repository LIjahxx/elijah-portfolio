'use client'

import { useState } from 'react'

interface CopyButtonProps {
  text: string
  label?: string
  copiedLabel?: string
  onCopy?: () => void
  className?: string
}

export default function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  onCopy,
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    if (onCopy) onCopy()
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 ${className}`}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? (
        <span className="text-iris">{copiedLabel}</span>
      ) : (
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-shrink-0"
          >
            <rect width="16" height="12" x="2" y="7" rx="2" ry="2" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <path d="M12 5h14" />
            <path d="M16 11h6" />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  )
}
