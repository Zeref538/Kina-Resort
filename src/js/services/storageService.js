// Firebase Storage Service
// Handles file uploads and downloads

import { storage } from '../lib/firebaseClient.js';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject,
  listAll,
  getMetadata
} from 'firebase/storage';

/**
 * Upload a file to Firebase Storage
 * @param {File|Blob} file - The file to upload
 * @param {string} path - Storage path (e.g., 'images/rooms/room1.jpg')
 * @param {Object} metadata - Optional metadata
 * @returns {Promise<string>} Download URL
 */
export async function uploadFile(file, path, metadata = {}) {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file, metadata);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
}

/**
 * Upload a user's file (e.g., profile picture, booking document)
 * @param {File|Blob} file - The file to upload
 * @param {string} userId - User ID
 * @param {string} subfolder - Subfolder (e.g., 'profile', 'bookings')
 * @param {string} filename - Optional filename (defaults to file name)
 * @returns {Promise<string>} Download URL
 */
export async function uploadUserFile(file, userId, subfolder, filename = null) {
  const name = filename || file.name;
  const path = `uploads/${userId}/${subfolder}/${name}`;
  return uploadFile(file, path);
}

/**
 * Upload a booking document
 * @param {File|Blob} file - The file to upload
 * @param {string} userId - User ID
 * @param {string} bookingId - Booking ID
 * @param {string} filename - Optional filename
 * @returns {Promise<string>} Download URL
 */
export async function uploadBookingDocument(file, userId, bookingId, filename = null) {
  const name = filename || file.name;
  const path = `bookings/${userId}/${bookingId}/${name}`;
  return uploadFile(file, path);
}

/**
 * Get download URL for a file
 * @param {string} path - Storage path
 * @returns {Promise<string>} Download URL
 */
export async function getFileURL(path) {
  try {
    const storageRef = ref(storage, path);
    return await getDownloadURL(storageRef);
  } catch (error) {
    console.error('Error getting file URL:', error);
    throw error;
  }
}

/**
 * Delete a file from Storage
 * @param {string} path - Storage path
 */
export async function deleteFile(path) {
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
}

/**
 * List files in a directory
 * @param {string} path - Storage path
 * @returns {Promise<Array>} List of file references
 */
export async function listFiles(path) {
  try {
    const storageRef = ref(storage, path);
    const result = await listAll(storageRef);
    return result.items;
  } catch (error) {
    console.error('Error listing files:', error);
    throw error;
  }
}

/**
 * Get file metadata
 * @param {string} path - Storage path
 * @returns {Promise<Object>} File metadata
 */
export async function getFileMetadata(path) {
  try {
    const storageRef = ref(storage, path);
    return await getMetadata(storageRef);
  } catch (error) {
    console.error('Error getting file metadata:', error);
    throw error;
  }
}

export default {
  uploadFile,
  uploadUserFile,
  uploadBookingDocument,
  getFileURL,
  deleteFile,
  listFiles,
  getFileMetadata
};

