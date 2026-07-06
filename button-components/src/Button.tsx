import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
    label: string,
    onClick?: () => void,
    disabled?: boolean,
    variant?: 'primary' | 'secondary',
    size?: "small" | "medium" | "large",
    icon?: ReactNode,
    isLoading?: boolean
    
}

function Counter({ label, onClick, disabled, variant = 'primary', size = "medium", icon, isLoading }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`button ${variant} ${size}`}>
      { isLoading ? <span className="loader"/> : icon && <span className="button-icon">{icon}</span>}
      { !isLoading && label }
    </button>
  )
}

export default Counter
