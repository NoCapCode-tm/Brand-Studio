import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import styles from './LuxurySelect.module.css';

export function LuxurySelect({
  id,
  label,
  value,
  options,
  onChange,
  variant = 'box',
  icon,
  placeholder = 'Select an option',
  className = '',
  align = 'left',
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const rootRef = useRef(null);
  const generatedId = useId();
  const controlId = id ?? generatedId;

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    if (idx >= 0) setActiveIndex(idx);
  }, [value, options]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const chosen = options[activeIndex];
      if (chosen) {
        onChange(chosen.value);
        setOpen(false);
      }
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  const triggerClass =
    variant === 'underline'
      ? `${styles.triggerUnderline} ${open ? styles.triggerUnderlineOpen : ''}`
      : `${styles.triggerBox} ${open ? styles.triggerBoxOpen : ''}`;

  return (
    <div ref={rootRef} className={`${styles.root} ${className}`}>
      {label && (
        <label htmlFor={controlId} className="sr-only">
          {label}
        </label>
      )}

      <button
        id={controlId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={triggerClass}
      >
        <span className={styles.leftContent}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <span className={variant === 'underline' ? styles.labelUnderline : styles.labelBox}>
            {selectedOption?.label ?? placeholder}
          </span>
        </span>

        <ChevronDown
          size={14}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-activedescendant={`${controlId}-opt-${activeIndex}`}
          className={`${styles.listbox} ${align === 'right' ? styles.alignRight : styles.alignLeft}`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === activeIndex;
            const optionClasses = [
              styles.option,
              isSelected ? styles.optionSelected : isHighlighted ? styles.optionHighlighted : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li
                key={opt.value}
                id={`${controlId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={optionClasses}
              >
                <div className={styles.optTextWrap}>
                  <span
                    className={
                      variant === 'underline' ? styles.optTitleUnderline : styles.optTitleBox
                    }
                  >
                    {opt.label}
                  </span>
                  {opt.meta && <span className={styles.optMeta}>{opt.meta}</span>}
                </div>

                {isSelected && <Check size={14} className={styles.checkIcon} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
