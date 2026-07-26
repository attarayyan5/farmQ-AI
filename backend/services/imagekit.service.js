import imagekit from "../config/imagekit.js";

export const uploadImage = async (
    fileBuffer,
    fileName,
    folder
) => {
    return await imagekit.upload({
        file: fileBuffer,
        fileName,
        folder,
    });
};

export const deleteImage = async (
    fileId
) => {
    return await imagekit.deleteFile(fileId);
};