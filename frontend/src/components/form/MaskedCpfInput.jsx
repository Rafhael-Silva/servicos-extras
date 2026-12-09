import { forwardRef } from 'react';

const MaskedCpfInput = forwardRef((props, ref) => {
  const { onChange, onBlur, name, className, placeholder, id } = props;

  const handleChange = (event) => {
    const rawValue = event.target.value;

    let maskedValue = rawValue
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1-$2')
      .substring(0, 14);

    event.target.value = maskedValue;

    onChange(event);
  };

  return (
    <input
      id={id}
      type="text"
      name={name}
      onChange={handleChange}
      onBlur={onBlur}
      ref={ref}
      className={className}
      placeholder={placeholder}
    />
  );
});

export default MaskedCpfInput;
