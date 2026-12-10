import { useState, type ButtonHTMLAttributes } from 'react';
import { Check, Minus, Plus } from 'lucide-react';

/* ------------------------------------------------------------ 复选框 */
export interface CheckboxProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Checkbox({ checked, defaultChecked, onChange, label, className = '', ...rest }: CheckboxProps) {
  const [inner, setInner] = useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const value = isControlled ? checked : inner;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={value}
      aria-label={label}
      className={`g-check ${className}`}
      onClick={() => {
        const next = !value;
        if (!isControlled) setInner(next);
        onChange?.(next);
      }}
      {...rest}
    >
      <Check size={22} strokeWidth={5} />
    </button>
  );
}

/* ------------------------------------------------------------ 单选框 */
export interface RadioProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Radio({ checked = false, onChange, label, className = '', ...rest }: RadioProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={label}
      className={`g-radio ${className}`}
      onClick={() => onChange?.(true)}
      {...rest}
    />
  );
}

/* -------------------------------------------------------------- 开关 */
export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Switch({ checked, defaultChecked, onChange, label, className = '', ...rest }: SwitchProps) {
  const [inner, setInner] = useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const value = isControlled ? checked : inner;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={label}
      className={`g-switch ${className}`}
      onClick={() => {
        const next = !value;
        if (!isControlled) setInner(next);
        onChange?.(next);
      }}
      {...rest}
    >
      <span className="g-switch__track" />
      <span className="g-switch__fill" />
      <span className="g-switch__knob" />
    </button>
  );
}

/* -------------------------------------------------------- 切换按钮 */
export interface SegmentedControlProps<T extends string = string> {
  size?: 'large' | 'small';
  options: readonly T[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** 小号仅支持 88px 宽标签，超出请使用大号 */
  className?: string;
}
export function SegmentedControl<T extends string = string>({
  size = 'large',
  options,
  value,
  defaultValue,
  onChange,
  className = '',
}: SegmentedControlProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue ?? options[0]);
  const current = value ?? inner;
  return (
    <div className={`g-seg g-seg--${size} ${className}`} role="tablist">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={current === opt}
          className="g-seg__item"
          onClick={() => {
            setInner(opt);
            onChange?.(opt);
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------ 滑动步进器 */
export interface StepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  className?: string;
}
export function Stepper({ value, defaultValue = 0, min = 0, max = 99, step = 1, onChange, className = '' }: StepperProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    setInner(clamped);
    onChange?.(clamped);
  };
  return (
    <div className={`g-stepper ${className}`} role="group" aria-label="滑动步进器">
      <button type="button" className="g-stepper__btn" disabled={current <= min} onClick={() => set(current - step)} aria-label="减少">
        <Minus size={28} strokeWidth={4} />
      </button>
      <span className="g-stepper__value">{current}</span>
      <button type="button" className="g-stepper__btn" disabled={current >= max} onClick={() => set(current + step)} aria-label="增加">
        <Plus size={28} strokeWidth={4} />
      </button>
    </div>
  );
}
