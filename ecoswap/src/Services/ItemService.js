import { db, storage } from "../Services/firebase";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  query,
  orderBy,
  where,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

// reference to items collection
const itemsCollection = collection(db, "items");

// creating new item
export const addItem = async (itemData) => {
  const { image, ...fields } = itemData; // extract image file

  let imageUrl = "";

  // Upload image only if provided
  if (image) {
    const imageRef = ref(storage, `items/${Date.now()}_${image.name}`);
    await uploadBytes(imageRef, image);
    imageUrl = await getDownloadURL(imageRef);
  }

  // Add item to Firestore
  const docRef = await addDoc(itemsCollection, {
    ...fields,
    imageUrl,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};

 // Get all items for Home page
 


export const getAllItems = async () => {
  const q = query(itemsCollection, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  // map through documents and return data
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Get the items by their id for the itemdetails page
export const getItemById = async (id) => {
  const docRef = doc(db, "items", id);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) return null;

  return { id: snapshot.id, ...snapshot.data() };
};


  //Get items created by a specific user
 
export const getItemsByUser = async (userId) => {
  const q = query(itemsCollection, where("createdBy", "==", userId), orderBy("createdAt", "desc"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// update an existing iyem
export const updateItem = async (id, updatedData) => {
  const docRef = doc(db, "items", id);
  await updateDoc(docRef, updatedData);
};

// deleting items
export const deleteItem = async (id, imageUrl) => {
  const docRef = doc(db, "items", id);
  await deleteDoc(docRef);

  // Delete image if exists
  if (imageUrl) {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
  }
};

export default getAllItems;