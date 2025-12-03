import React, { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

const ImageUpload = ({
    images = [],
    onChange,
    maxImages = 5,
    maxSize = 5
}) => {
    const [isDragging, setIsDragging] = useState(false)
    const [error, setError] = useState('')
    const fileInputRef = useRef(null)

    const validateFile = (file) => {
        // Check file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
        if (!validTypes.includes(file.type)) {
            return 'Please upload only image files (JPG, PNG, WEBP, GIF)'
        }

        // Check file size (convert MB to bytes)
        const maxSizeBytes = maxSize * 1024 * 1024
        if (file.size > maxSizeBytes) {
            return `File size must be less than ${maxSize}MB`
        }

        return null
    }

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result)
            reader.onerror = reject
            reader.readAsDataURL(file)
        })
    }

    const processFiles = async (files) => {
        setError('')

        // Check if adding these files would exceed max
        if (images.length + files.length > maxImages) {
            setError(`Maximum ${maxImages} images allowed`)
            return
        }

        const newImages = []

        for (const file of files) {
            const validationError = validateFile(file)
            if (validationError) {
                setError(validationError)
                return
            }

            try {
                const base64 = await convertToBase64(file)
                newImages.push(base64)
            } catch (err) {
                setError('Failed to process image')
                return
            }
        }

        onChange([...images, ...newImages])
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }

    const handleDrop = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const files = Array.from(e.dataTransfer.files)
        await processFiles(files)
    }

    const handleFileInput = async (e) => {
        const files = Array.from(e.target.files)
        await processFiles(files)
        // Reset input so same file can be selected again
        e.target.value = ''
    }

    const handleRemoveImage = (index) => {
        const newImages = images.filter((_, i) => i !== index)
        onChange(newImages)
        setError('')
    }

    const handleClick = () => {
        fileInputRef.current?.click()
    }

    return (
        <div className="space-y-4">
            {/* Upload Zone */}
            {images.length < maxImages && (
                <div
                    onClick={handleClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
            relative border-2 border-dashed rounded-lg p-8
            transition-all duration-200 cursor-pointer
            ${isDragging
                            ? 'border-neon-blue bg-neon-blue/5 scale-[1.02]'
                            : 'border-gray-600 bg-dark-300 hover:border-gray-500'
                        }
          `}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileInput}
                        className="hidden"
                    />

                    <div className="flex flex-col items-center justify-center space-y-3">
                        <div className={`
              p-4 rounded-full transition-all duration-200
              ${isDragging ? 'bg-neon-blue/20' : 'bg-gray-700'}
            `}>
                            <Upload
                                className={`w-8 h-8 transition-colors duration-200 ${isDragging ? 'text-neon-blue' : 'text-gray-400'
                                    }`}
                            />
                        </div>

                        <div className="text-center">
                            <p className="text-gray-300 font-medium">
                                {isDragging ? 'Drop images here' : 'Drag & drop images or click to browse'}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                Support: JPG, PNG, WEBP, GIF (Max {maxSize}MB, up to {maxImages} images)
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500 rounded-lg">
                    <p className="text-red-500 text-sm">{error}</p>
                </div>
            )}

            {/* Image Previews */}
            {images.length > 0 && (
                <div>
                    <p className="text-sm text-gray-400 mb-3">
                        {images.length} of {maxImages} images uploaded
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="relative group aspect-square rounded-lg overflow-hidden bg-dark-300 border border-gray-600"
                            >
                                <img
                                    src={image}
                                    alt={`Upload ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />

                                {/* Remove Button */}
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(index)}
                                    className="absolute top-2 right-2 p-1.5 bg-red-500 rounded-full
                           opacity-0 group-hover:opacity-100 transition-opacity
                           hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                                    aria-label="Remove image"
                                >
                                    <X className="w-4 h-4 text-white" />
                                </button>

                                {/* Image Number Badge */}
                                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 rounded text-xs text-white">
                                    {index + 1}
                                </div>
                            </div>
                        ))}

                        {/* Add More Images Placeholder */}
                        {images.length < maxImages && (
                            <div
                                onClick={handleClick}
                                className="aspect-square rounded-lg border-2 border-dashed border-gray-600 
                         bg-dark-300 hover:border-gray-500 hover:bg-dark-300/50 
                         transition-all cursor-pointer flex items-center justify-center"
                            >
                                <div className="text-center">
                                    <ImageIcon className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                                    <p className="text-xs text-gray-500">Add More</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default ImageUpload
