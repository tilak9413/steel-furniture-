import React from 'react';
import { Form } from 'react-bootstrap';

interface Option {
    value: string | number;
    label: string;
}

interface CustomSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
    label?: string;
    error?: string;
    options: Option[];
    placeholder?: string;
    size?: 'sm' | 'lg';
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, error, options, placeholder = "Select an option", className, size, ...props }) => {
    return (
        <Form.Group className={`mb-3 ${className}`}>
            {label && <Form.Label>{label}</Form.Label>}
            <Form.Select isInvalid={!!error} size={size} {...props}>
                <option value="">{placeholder}</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </Form.Select>
            {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
        </Form.Group>
    );
};

export default CustomSelect;
