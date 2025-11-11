// Firebase-integrated Rooms Service
// Manages room data and availability using Firestore

import { getAllRooms, getRoom } from './firebaseService.js';

// Helper to get all rooms (including unavailable for admin)
async function getAllRoomsForAdmin() {
  try {
    const { collection, getDocs } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    const roomsSnapshot = await getDocs(collection(db, 'rooms'));
    return roomsSnapshot.docs.map(doc => ({
      id: doc.id,
      roomId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching all rooms:', error);
    throw error;
  }
}

/**
 * Fetch all available rooms from Firestore
 */
export async function fetchRooms() {
  try {
    const rooms = await getAllRooms();
    
    // Transform to app format if needed
    return rooms.map(room => ({
      id: room.id || room.roomId,
      roomId: room.id || room.roomId,
      title: room.name || room.title,
      name: room.name || room.title,
      type: room.type,
      category: room.category || 'rooms',
      price: room.price,
      capacity: room.capacity || room.maxGuests,
      description: room.description,
      amenities: room.amenities || [],
      images: room.images || [],
      imageUrl: room.images?.[0] || room.imageUrl,
      available: room.available !== false
    }));
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
}

/**
 * Fetch single room details
 */
export async function fetchRoomDetails(roomId) {
  try {
    const room = await getRoom(roomId);
    
    return {
      id: room.id || room.roomId,
      roomId: room.id || room.roomId,
      title: room.name || room.title,
      name: room.name || room.title,
      type: room.type,
      category: room.category || 'rooms',
      price: room.price,
      capacity: room.capacity || room.maxGuests,
      description: room.description,
      amenities: room.amenities || [],
      images: room.images || [],
      imageUrl: room.images?.[0] || room.imageUrl,
      available: room.available !== false
    };
  } catch (error) {
    console.error('Error fetching room details:', error);
    throw error;
  }
}

// Alias for compatibility
export const getRooms = fetchRooms;

/**
 * Add a new room (admin only)
 */
export async function addRoom(roomData) {
  try {
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    const room = {
      name: roomData.name,
      type: roomData.type,
      price: roomData.price || 0,
      capacity: roomData.capacity || 1,
      available: roomData.available !== false,
      description: roomData.description || '',
      amenities: roomData.amenities || [],
      images: roomData.images || [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    const docRef = await addDoc(collection(db, 'rooms'), room);
    return {
      id: docRef.id,
      ...room
    };
  } catch (error) {
    console.error('Error adding room:', error);
    throw error;
  }
}

/**
 * Update an existing room (admin only)
 */
export async function updateRoom(roomId, updates) {
  try {
    const { doc, updateDoc, serverTimestamp } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    await updateDoc(doc(db, 'rooms', roomId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
    
    return getRoom(roomId);
  } catch (error) {
    console.error('Error updating room:', error);
    throw error;
  }
}

/**
 * Delete a room (admin only)
 */
export async function deleteRoom(roomId) {
  try {
    const { doc, deleteDoc } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    await deleteDoc(doc(db, 'rooms', roomId));
  } catch (error) {
    console.error('Error deleting room:', error);
    throw error;
  }
}

export default {
  fetchRooms,
  getRooms,
  fetchRoomDetails,
  addRoom,
  updateRoom,
  deleteRoom
};

