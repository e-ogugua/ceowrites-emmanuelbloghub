import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

describe('ThemeToggle', () => {
  it('should render without crashing', () => {
    render(<ThemeToggle />)
    expect(screen.getByLabelText('Toggle theme')).toBeInTheDocument()
  })

  it('should have proper accessibility attributes', () => {
    render(<ThemeToggle />)
    const button = screen.getByLabelText('Toggle theme')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-label')
  })
})
