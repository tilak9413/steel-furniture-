import React from 'react';
import { Form } from 'react-bootstrap';

interface CustomInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: string;
    error?: string;
    type?: string;
    size?: 'sm' | 'lg';
}

const CustomInput: React.FC<CustomInputProps> = ({ label, error, type = "text", className, size, ...props }) => {
    return (
        <Form.Group className={`mb-3 ${className}`}>
            {label && <Form.Label>{label}</Form.Label>}
            <Form.Control
                type={type}
                isInvalid={!!error}
                size={size}
                {...(props as any)}
            />
            {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
        </Form.Group>
    );
};

export default CustomInput;
