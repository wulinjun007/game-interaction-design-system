import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';

/* -------------------------------------------------------------- 输入框 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'prefix'> {
  size?: 'small' | 'medium' | 'large';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  prefix?: ReactNode;
  suffix?: ReactNode;
}
export function Input({ size = 'medium', value, defaultValue = '', onChange, prefix, suffix, className = '', ...rest }: InputProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <label className={`g-input g-input--${size} ${className}`} data-filled={current.length > 0}>
      {prefix}
      <input
        {...rest}
        value={current}
        onChange={(e) => {
          setInner(e.target.value);
          onChange?.(e.target.value);
        }}
      />
      {suffix}
    </label>
  );
}

/* ---------------------------------------------------------- 搜索按钮 */
export interface SearchButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  size?: 'small' | 'medium';
}
export function SearchButton({ size = 'medium', className = '', ...rest }: SearchButtonProps) {
  return (
    <button type="button" className={`g-search-btn g-search-btn--${size} ${className}`} aria-label="搜索" {...rest}>
      <Search size={size === 'medium' ? 28 : 20} strokeWidth={2.5} />
    </button>
  );
}

/* ---------------------------------------------------------- 搜索输入框 */
export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value'> {
  size?: 'small' | 'large';
  /** 带按钮搜索框 */
  withButton?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
}
export function SearchInput({
  size = 'large',
  withButton,
  value,
  defaultValue = '',
  onChange,
  onSearch,
  className = '',
  ...rest
}: SearchInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const field = (
    <label className={`g-search g-search--${size} ${className}`}>
      <Search className="g-search__icon" size={size === 'large' ? 26 : 20} strokeWidth={2.5} />
      <input
        type="search"
        {...rest}
        value={current}
        onChange={(e) => {
          setInner(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearch?.(current);
        }}
      />
      {current.length > 0 && (
        <button type="button" className="g-search__clear" aria-label="清空" onClick={() => {
          setInner('');
          onChange?.('');
        }}>
          <X size={size === 'large' ? 22 : 18} strokeWidth={3} />
        </button>
      )}
    </label>
  );
  if (!withButton) return field;
  return (
    <span className="g-search__wrap">
      {field}
      <SearchButton size={size === 'large' ? 'medium' : 'small'} onClick={() => onSearch?.(current)} />
    </span>
  );
}

/* ---------------------------------------------------- 上拉下拉选择器 */
export interface SelectProps<T extends string = string> {
  options: readonly T[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  direction?: 'down' | 'up';
  disabled?: boolean;
  placeholder?: string;
  /** 默认展开（用于演示） */
  defaultOpen?: boolean;
  className?: string;
}
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  direction = 'down',
  disabled,
  placeholder = '请选择',
  defaultOpen = false,
  className = '',
}: SelectProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue);
  const [open, setOpen] = useState(defaultOpen);
  const current = value ?? inner;
  return (
    <div className={`g-select ${direction === 'up' ? 'g-select--up' : ''} ${className}`}>
      <button
        type="button"
        className="g-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        {current ?? placeholder}
        {direction === 'down' ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
      </button>
      {open && (
        <div className="g-select__panel" role="listbox">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              role="option"
              aria-selected={current === opt}
              className="g-select__option"
              onClick={() => {
                setInner(opt);
                onChange?.(opt);
                setOpen(false);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
