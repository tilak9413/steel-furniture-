import React, { useState } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { FaUpload, FaTrash } from 'react-icons/fa';
import axios from 'axios';

interface ImageUploadProps {
    value: string;
    onChange: (value: string) => void;
    label?: string;
    placeholder?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ value, onChange, label = "Upload Image", placeholder = "Image URL" }) => {
    const [uploading, setUploading] = useState(false);

    const uploadFileHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };

            const { data } = await axios.post('http://localhost:5000/api/upload', formData, config);
            onChange(data);
            setUploading(false);
        } catch (error: any) {
            console.error(error);
            setUploading(false);
            const errorMsg = error.response?.data?.message || error.message || 'Image upload failed!';
            alert(`Upload Error: ${errorMsg}`);
        }
    };

    return (
        <Form.Group className="mb-3">
            {label && <Form.Label>{label}</Form.Label>}
            <div className="d-flex gap-2 align-items-center">
                <Form.Control
                    type="text"
                    placeholder={placeholder}
                    value={value}
                    readOnly
                />
                <Form.Label className="btn btn-outline-primary mb-0 d-flex align-items-center gap-2" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    {uploading ? <Spinner animation="border" size="sm" /> : <FaUpload />}
                    {uploading ? 'Uploading...' : 'Upload'}
                    <input type="file" hidden onChange={uploadFileHandler} disabled={uploading} />
                </Form.Label>
                {value && (
                    <Button variant="outline-danger" onClick={() => onChange('')}>
                        <FaTrash />
                    </Button>
                )}
            </div>
            {value && (
                <div className="mt-2">
                    <img
                        src={`http://localhost:5000${value}`}
                        alt="Preview"
                        style={{ height: '100px', objectFit: 'cover' }}
                        className="rounded border"
                    />
                    <div className="small text-muted mt-1">Uploaded: {value}</div>
                </div>
            )}
        </Form.Group>
    );
};

export default ImageUpload;
