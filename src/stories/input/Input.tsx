'use client';

import './input.css';

export interface InputProps {
  /** Input size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Placeholder text */
  placeholder?: string;
  /** Input value */
  value?: string;
  /** Change handler */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Input type */
  type?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/** Input component with size variants */
export const Input = ({
  size = 'md',
  placeholder,
  value,
  onChange,
  type = 'text',
  disabled = false,
  className = '',
  ...props
}: InputProps) => {
  return (
    <input
      type={type}
      className={`storybook-input storybook-input--${size} ${className}`.trim()}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    />
  );
};

