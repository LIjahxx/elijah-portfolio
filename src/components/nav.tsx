'use client'

import Link from 'next/link'
import { useState } from 'react'
import CopyButton from './copy-button'

const EMAIL = 'rebongelijah5@gmail.com'

export default function Nav() {
  const [isCopied, setIsCopied] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-pine/30 bg-plaster/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src="/assets/initials.jpeg"
            alt="Elijah Rebong brand mark"
            className="w-8 h-8 rounded-sm group-hover:rotate-6 transition-transform duration-500 ease-out"
          />
          <span className="font-display text-bronze tracking-tight">Elijah Rebong</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-bronze/80">
          <Link href="#builds" className="hover:text-iris transition-colors">
            Builds
          </Link>
          <Link href="#reliability" className="hover:text-iris transition-colors">
            Reliability
          </Link>
          <Link href="#engagement" className="hover:text-iris transition-colors">
            Engagement
          </Link>
        </div>

        <CopyButton
          text={EMAIL}
          label="Copy email"
          copiedLabel="Copied!"
          onCopy={() => setIsCopied(true)}
          className="px-4 py-2 text-sm font-medium text-bronze border border-pine rounded hover:bg-bronze hover:text-plaster transition-colors"
        />
      </div>
    </nav>
  )
}
