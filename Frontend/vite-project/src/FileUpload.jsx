import { useState, useRef } from 'react';
import { FileText, FileSpreadsheet, Upload, X, ImageIcon } from 'lucide-react'; // Added ImageIcon for photo preview icon
import axios from 'axios';

const FileUpload = ({ setResumeData }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedPhoto, setSelectedPhoto] = useState(null); // new state for photo
    const [dragActive, setDragActive] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadResult, setUploadResult] = useState(null);
    const fileInputRef = useRef(null);
    const photoInputRef = useRef(null); // ref for photo input

    const allowedTypes = {
        'application/pdf': 'PDF',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
        'application/vnd.ms-excel': 'XLS',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
    };

    const allowedPhotoTypes = {
        'image/jpeg': true,
        'image/png': true,
        'image/jpg': true,
        'image/gif': true,
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getFileIcon = (fileType) => {
        if (fileType === 'application/pdf') return <FileText className="w-8 h-8 text-red-500" />;
        if (fileType.includes('word')) return <FileText className="w-8 h-8 text-blue-500" />;
        if (fileType.includes('sheet') || fileType.includes('excel')) return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
        return <FileText className="w-8 h-8 text-gray-500" />;
    };

    const handleFileSelect = (file) => {
        if (allowedTypes[file.type]) {
            setSelectedFile(file);
            setUploadResult(null);
        } else {
            alert('Please select a valid file type: PDF, DOCX, XLS, or XLSX');
        }
    };

    const handlePhotoSelect = (file) => {
        if (allowedPhotoTypes[file.type]) {
            setSelectedPhoto(file);
            setUploadResult(null);
        } else {
            alert('Please select a valid image file (JPEG, PNG, GIF)');
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };

    const handleInputChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
        }
    };

    const handlePhotoChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handlePhotoSelect(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return;
        setIsUploading(true);
        setUploadResult(null);

        const formData = new FormData();
        formData.append("file", selectedFile);

        if (selectedPhoto) {
            formData.append("photo", selectedPhoto);
        }

        try {
            const response = await axios.post(
                `http://localhost:9500/api/upload`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );

            const { formatted } = response.data;
            const parsed = JSON.parse(formatted);
            console.log(parsed);
            setResumeData(parsed);
            setUploadResult({ success: true, data: response.data });
        } catch (err) {
            setUploadResult({ success: false, error: err.response?.data?.error || "Upload failed" });
        } finally {
            setIsUploading(false);
            setSelectedFile(null);
            setSelectedPhoto(null);
            if (fileInputRef.current) fileInputRef.current.value = '';
            if (photoInputRef.current) photoInputRef.current.value = '';
        }
    };


    const removeFile = () => {
        setSelectedFile(null);
        setUploadResult(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removePhoto = () => {
        setSelectedPhoto(null);
        setUploadResult(null);
        if (photoInputRef.current) photoInputRef.current.value = '';
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-200 space-y-6">
            <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Upload Resume</h2>
                <p className="text-sm text-gray-600">Supported formats: PDF, DOCX, XLS, XLSX</p>
            </div>

            {/* Dropzone for Resume */}
            <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.xls,.xlsx"
                    onChange={handleInputChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="space-y-3">
                    <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                        <Upload className="w-6 h-6 text-gray-500" />
                    </div>
                    <div>
                        <p className="text-gray-600 font-medium">Drag and drop your file here</p>
                        <p className="text-sm text-gray-500 mt-1">
                            or <span className="text-blue-500 font-medium">browse</span> to choose
                        </p>
                    </div>
                </div>
            </div>

            {/* File Preview */}
            {selectedFile && (
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        {getFileIcon(selectedFile.type)}
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-800 truncate">{selectedFile.name}</p>
                            <p className="text-xs text-gray-500">
                                {formatFileSize(selectedFile.size)} • {allowedTypes[selectedFile.type]}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={removeFile}
                        className="ml-2 p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                        <X className="w-4 h-4 text-gray-500" />
                    </button>
                </div>
            )}

            {/* Photo Upload Section */}
            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Upload Photo (Optional)</h3>
                <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="mb-3"
                />

                {selectedPhoto && (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between max-w-xs">
                        <div className="flex items-center space-x-3">
                            <img
                                src={URL.createObjectURL(selectedPhoto)}
                                alt="Selected"
                                className="w-12 h-12 object-cover rounded-full"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-gray-800 truncate">{selectedPhoto.name}</p>
                                <p className="text-xs text-gray-500">{formatFileSize(selectedPhoto.size)}</p>
                            </div>
                        </div>
                        <button
                            onClick={removePhoto}
                            className="ml-2 p-1 hover:bg-gray-200 rounded-full transition-colors"
                        >
                            <X className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>
                )}
            </div>

            {/* Upload Button */}
            {selectedFile && (
                <div>
                    <button
                        onClick={handleUpload}
                        disabled={isUploading}
                        className={`w-full text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 ${isUploading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        <Upload className="w-4 h-4" />
                        <span>{isUploading ? 'Uploading...' : 'Upload File'}</span>
                    </button>
                </div>
            )}

            {/* Upload Result */}
            {uploadResult && (
                <div className={`p-4 rounded-lg ${uploadResult.success ? 'bg-green-50' : 'bg-red-50'}`}>
                    <p className={`text-sm ${uploadResult.success ? 'text-green-700' : 'text-red-700'}`}>
                        {uploadResult.success
                            ? '✅ Resume uploaded and processed successfully!'
                            : `❌ Error: ${uploadResult.error}`}
                    </p>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
