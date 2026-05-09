import React from 'react';

interface VariantSelectorProps {
  /** The dimension label, e.g. "Color" or "Storage" */
  label: string;
  /** All available values for this dimension */
  options: string[];
  /** The currently selected value */
  selected: string;
  disabledOptions?: Set<string>;
  onChange: (value: string) => void;
}

/**
 * Renders a row of selectable variant chips for a single dimension.
 * Options that would lead to an out-of-stock combination are visually
 * marked as unavailable.
 */
const VariantSelector: React.FC<VariantSelectorProps> = ({
  label,
  options,
  selected,
  disabledOptions,
  onChange,
}) => {
  return (
    <div className="variant-selector">
      <span className="variant-selector__label">{label}:</span>
      <div className="variant-selector__options" role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const isSelected = option === selected;
          const isDisabled = disabledOptions?.has(option) ?? false;

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isDisabled && !isSelected}
              className={[
                'variant-selector__chip',
                isSelected && 'variant-selector__chip--selected',
                isDisabled && !isSelected && 'variant-selector__chip--disabled',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onChange(option)}
              title={isDisabled && !isSelected ? 'This combination is out of stock' : option}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default VariantSelector;
