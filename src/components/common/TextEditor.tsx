import React from 'react';
import { Form } from 'react-bootstrap';

interface TextEditorProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

const TextEditor: React.FC<TextEditorProps> = ({ label, error, className, ...props }) => {
    return (
        <Form.Group className={`mb-3 ${className}`}>
            {label && <Form.Label>{label}</Form.Label>}
            <Form.Control
                as="textarea"
                rows={5}
                isInvalid={!!error}
                className="font-monospace"
                {...(props as any)}
            />
            {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
            <Form.Text className="text-muted">
                * Supports basic text input. For rich text, integration with a library like React Quill is recommended.
            </Form.Text>
        </Form.Group>
    );
};

export default TextEditor;
