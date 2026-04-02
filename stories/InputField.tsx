import './input-field.css';

export interface InputFieldProps {
  label: string;
  placeholder?: string;
  helperText?: string;
  value?: string;
  type?: 'text' | 'email' | 'password';
  disabled?: boolean;
}

export const InputField = ({
  label,
  placeholder = 'Type something...',
  helperText,
  value,
  type = 'text',
  disabled = false,
}: InputFieldProps) => {
  return (
    <label className="storybook-input-field">
      <span className="storybook-input-field__label">{label}</span>
      <input
        className="storybook-input-field__input"
        type={type}
        placeholder={placeholder}
        defaultValue={value}
        disabled={disabled}
      />
      {helperText ? <span className="storybook-input-field__help">{helperText}</span> : null}
    </label>
  );
};
