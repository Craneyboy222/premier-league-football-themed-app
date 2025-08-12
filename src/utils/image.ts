/* Image utilities */
import sharp from 'sharp';

export async function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  try {
    return await sharp(buffer).resize(width, height).toBuffer();
  } catch (error) {
    console.error('Error resizing image:', error);
    throw error;
  }
}

export async function convertToFormat(buffer: Buffer, format: 'jpeg' | 'png' | 'webp'): Promise<Buffer> {
  try {
    return await sharp(buffer).toFormat(format).toBuffer();
  } catch (error) {
    console.error('Error converting image format:', error);
    throw error;
  }
}