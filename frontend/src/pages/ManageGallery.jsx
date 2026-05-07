import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Search, Filter, X, Upload } from 'lucide-react';
import axios from 'axios';

const ManageGallery = () => {
    const [images, setImages] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    
    // Form States
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Events');
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        fetchPhotos();
    }, []);

    const fetchPhotos = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:5000/api/gallery');
            setImages(response.data);
        } catch (error) {
            console.error('Error fetching photos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!selectedFile) return alert('Please select an image');

        setUploading(true);
        const formData = new FormData();
        formData.append('image', selectedFile);
        formData.append('title', title);
        formData.append('category', category);

        try {
            await axios.post('http://localhost:5000/api/gallery/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setShowModal(false);
            resetForm();
            fetchPhotos();
            alert('Photo uploaded successfully!');
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Upload failed. Check your Cloudinary credentials.');
        } finally {
            setUploading(false);
        }
    };

    const resetForm = () => {
        setTitle('');
        setCategory('Events');
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this photo?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/gallery/${id}`);
            fetchPhotos();
        } catch (error) {
            console.error('Delete failed:', error);
        }
    };

    return (
        <div className="manage-gallery">
            <div className="welcome-section">
                <h1>Photo Gallery Management</h1>
                <button className="btn-primary-red" onClick={() => setShowModal(true)}>
                    <Plus size={18} /> Upload New Photo
                </button>
            </div>

            <div className="gallery-toolbar">
                <div className="search-bar-light">
                    <Search size={18} />
                    <input type="text" placeholder="Search images by title..." />
                </div>
                <div className="filter-group">
                    <button className="btn-outline-light"><Filter size={16} /> Filter</button>
                    <select className="select-light">
                        <option>All Categories</option>
                        <option>Events</option>
                        <option>Speeches</option>
                        <option>Assets</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="loading-state">Loading gallery...</div>
            ) : (
                <div className="admin-gallery-grid">
                    {images.map((img) => (
                        <div key={img._id} className="gallery-admin-card">
                            <div className="card-image-wrap">
                                <img src={img.imageUrl} alt={img.title} />
                                <div className="card-overlay">
                                    <button className="action-circle-btn delete" onClick={() => handleDelete(img._id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <div className="card-details-light">
                                <h3>{img.title}</h3>
                                <div className="card-meta-row">
                                    <span className="cat-tag">{img.category}</span>
                                    <span className="date-text">{new Date(img.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Upload Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content-light">
                        <div className="modal-header">
                            <h2>Upload New Photo</h2>
                            <button className="close-btn" onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleUpload} className="upload-form">
                            <div className="upload-dropzone" onClick={() => document.getElementById('fileInput').click()}>
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Preview" className="preview-img" />
                                ) : (
                                    <>
                                        <Upload size={40} />
                                        <p>Click to select an image</p>
                                    </>
                                )}
                                <input 
                                    type="file" 
                                    id="fileInput" 
                                    hidden 
                                    onChange={handleFileChange} 
                                    accept="image/*"
                                />
                            </div>

                            <div className="form-group-light">
                                <label>Image Title</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter title..." 
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required 
                                />
                            </div>

                            <div className="form-group-light">
                                <label>Category</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                    <option value="Events">Events</option>
                                    <option value="Speeches">Speeches</option>
                                    <option value="Assets">Assets</option>
                                </select>
                            </div>

                            <button type="submit" className="btn-full-red" disabled={uploading}>
                                {uploading ? 'Uploading...' : 'Upload to Gallery'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageGallery;
