import imageCompression from 'browser-image-compression';

export const compressImage = async (imageFile) => {
    const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    };
    try {
        const compressedFile = await imageCompression(imageFile, options);
        console.log(`compressedFile size ${compressedFile.size / 1024 / 1024} MB`); // smaller than maxSizeMB
        return compressedFile;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

// Expose for verification requirement
if (typeof window !== 'undefined') {
    window.compressImage = compressImage;
}
