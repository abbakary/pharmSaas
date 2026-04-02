// Image Upload & Management System
// Integrates with Cloudinary for cloud storage

export interface UploadConfig {
  cloudName: string;
  uploadPreset: string;
  apiKey?: string;
  maxFileSize: number; // bytes
  allowedFormats: string[];
}

export interface UploadedImage {
  id: string;
  url: string;
  secureUrl: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
  fileSize: number;
  uploadedAt: Date;
  tags?: string[];
}

export interface ImageProcessingOptions {
  width?: number;
  height?: number;
  crop?: 'fill' | 'fit' | 'scale' | 'auto';
  quality?: 'auto' | 'best' | 'good' | 'eco' | 'low';
  format?: 'auto' | 'jpg' | 'png' | 'webp';
  compression?: 'default' | 'aggressive';
}

const defaultConfig: UploadConfig = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || '',
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
};

/**
 * Validate image before upload
 */
export function validateImage(
  file: File,
  config: UploadConfig = defaultConfig
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (file.size > config.maxFileSize) {
    errors.push(
      `File size exceeds maximum of ${config.maxFileSize / 1024 / 1024}MB`
    );
  }

  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!extension || !config.allowedFormats.includes(extension)) {
    errors.push(`File format not allowed. Allowed: ${config.allowedFormats.join(', ')}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Generate optimized image URL from Cloudinary
 */
export function generateOptimizedUrl(
  publicId: string,
  options: ImageProcessingOptions = {},
  cloudName: string = defaultConfig.cloudName
): string {
  const baseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`;

  const transformations: string[] = [];

  if (options.width || options.height) {
    const sizeTransform = `w_${options.width || 'auto'},h_${options.height || 'auto'}`;
    const cropTransform = options.crop ? `,c_${options.crop}` : '';
    transformations.push(sizeTransform + cropTransform);
  }

  if (options.quality) {
    transformations.push(`q_${options.quality}`);
  }

  if (options.format) {
    transformations.push(`f_${options.format}`);
  }

  if (options.compression === 'aggressive') {
    transformations.push('e_auto_brightness,e_auto_contrast');
  }

  const transformationString = transformations.length > 0
    ? transformations.join(',') + '/'
    : '';

  return `${baseUrl}/${transformationString}${publicId}`;
}

/**
 * Create responsive image URL set
 */
export interface ResponsiveImageSet {
  thumbnail: string;
  small: string;
  medium: string;
  large: string;
  original: string;
}

export function createResponsiveSet(
  publicId: string,
  cloudName: string = defaultConfig.cloudName
): ResponsiveImageSet {
  return {
    thumbnail: generateOptimizedUrl(publicId, { width: 150, height: 150, crop: 'fill', format: 'webp', quality: 'auto' }, cloudName),
    small: generateOptimizedUrl(publicId, { width: 300, height: 300, crop: 'fit', format: 'webp', quality: 'good' }, cloudName),
    medium: generateOptimizedUrl(publicId, { width: 600, height: 600, crop: 'fit', format: 'webp', quality: 'good' }, cloudName),
    large: generateOptimizedUrl(publicId, { width: 1200, height: 1200, crop: 'fit', format: 'webp', quality: 'best' }, cloudName),
    original: `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`,
  };
}

/**
 * Upload image to Cloudinary (browser-side using unsigned upload)
 */
export async function uploadToCloudinary(
  file: File,
  tags?: string[],
  config: UploadConfig = defaultConfig
): Promise<UploadedImage> {
  // Validate image
  const validation = validateImage(file, config);
  if (!validation.valid) {
    throw new Error(validation.errors.join(', '));
  }

  // Prepare FormData
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', config.uploadPreset);
  formData.append('cloud_name', config.cloudName);

  if (tags && tags.length > 0) {
    formData.append('tags', tags.join(','));
  }

  try {
    // Upload to Cloudinary
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      id: data.public_id,
      url: data.url,
      secureUrl: data.secure_url,
      publicId: data.public_id,
      width: data.width,
      height: data.height,
      format: data.format,
      fileSize: data.bytes,
      uploadedAt: new Date(),
      tags,
    };
  } catch (error) {
    throw new Error(
      `Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Delete image from Cloudinary (requires signed request - backend only)
 */
export async function deleteFromCloudinary(
  publicId: string,
  apiKey: string,
  cloudName: string = defaultConfig.cloudName
): Promise<boolean> {
  // This should be called from backend only with proper authentication
  // Using admin API requires authentication

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload?public_ids=${publicId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Basic ${Buffer.from(`api_key:${apiKey}`).toString('base64')}`,
        },
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Failed to delete image:', error);
    return false;
  }
}

/**
 * Create product image with automatic transformations
 */
export interface ProductImage {
  productId: string;
  original: string;
  thumbnail: string;
  display: string;
  alt: string;
  uploadedAt: Date;
}

export function createProductImage(
  productId: string,
  uploadedImage: UploadedImage,
  altText: string
): ProductImage {
  const responsiveSet = createResponsiveSet(uploadedImage.publicId);

  return {
    productId,
    original: responsiveSet.original,
    thumbnail: responsiveSet.thumbnail,
    display: responsiveSet.medium,
    alt: altText,
    uploadedAt: uploadedImage.uploadedAt,
  };
}

/**
 * Handle multiple image uploads (for gallery)
 */
export async function uploadMultiple(
  files: File[],
  tags?: string[],
  config: UploadConfig = defaultConfig
): Promise<UploadedImage[]> {
  const uploadPromises = files.map(file => uploadToCloudinary(file, tags, config));
  
  try {
    return await Promise.all(uploadPromises);
  } catch (error) {
    console.error('Batch upload failed:', error);
    throw error;
  }
}

/**
 * Get Cloudinary widget configuration
 */
export function getCloadinaryWidgetConfig() {
  return {
    cloudName: defaultConfig.cloudName,
    uploadPreset: defaultConfig.uploadPreset,
    sources: ['local', 'url', 'camera'],
    resourceType: 'image',
    clientAllowedFormats: defaultConfig.allowedFormats,
    maxFileSize: defaultConfig.maxFileSize,
    maxImageHeight: 2000,
    maxImageWidth: 2000,
    sslShimless: true,
  };
}

/**
 * Batch optimize existing images
 */
export async function batchOptimizeImages(
  publicIds: string[],
  options: ImageProcessingOptions = {}
): Promise<ResponsiveImageSet[]> {
  return publicIds.map(id => createResponsiveSet(id));
}

/**
 * Get image statistics and recommendations
 */
export interface ImageStats {
  totalImages: number;
  totalSize: number;
  avgImageSize: number;
  optimization: {
    uncompressed: number;
    webpMissing: number;
    largeImages: number;
  };
  recommendations: string[];
}

export function getImageStats(
  images: UploadedImage[]
): ImageStats {
  const totalSize = images.reduce((sum, img) => sum + img.fileSize, 0);
  const avgImageSize = images.length > 0 ? totalSize / images.length : 0;

  const uncompressed = images.filter(
    img => img.format !== 'webp' && img.fileSize > 500 * 1024
  ).length;
  const largeImages = images.filter(img => img.width > 1920).length;

  const recommendations: string[] = [];

  if (uncompressed > 0) {
    recommendations.push(
      `Convert ${uncompressed} images to WebP format for better compression`
    );
  }

  if (largeImages > 0) {
    recommendations.push(
      `Resize ${largeImages} large images (>1920px) to reduce storage`
    );
  }

  if (totalSize > 100 * 1024 * 1024) {
    recommendations.push(
      'Total image storage is large. Consider archiving old product images'
    );
  }

  return {
    totalImages: images.length,
    totalSize,
    avgImageSize,
    optimization: {
      uncompressed,
      webpMissing: uncompressed,
      largeImages,
    },
    recommendations,
  };
}
