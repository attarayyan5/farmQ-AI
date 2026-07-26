import imagekit from "../config/imagekit.js";

export const uploadImage = async (
    fileBuffer,
    fileName,
    folder
) => {

    const response = await imagekit.upload({
        file: fileBuffer,
        fileName,
        folder,
    });

    return response;
};

export const deleteImage = async (fileId) => {

    return await imagekit.deleteFile(fileId);

};