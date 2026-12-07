import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { getDb } from "./firebase";

const STORIES_COLLECTION = "stories";
const MAX_NAME_LENGTH = 80;
const MAX_TITLE_LENGTH = 120;
const MAX_CONTENT_LENGTH = 8000;

export function submitStory({ name, title, content }) {
  const db = getDb();
  if (!db) return Promise.reject(new Error("Firestore unavailable"));

  const trimmedName = name.trim().slice(0, MAX_NAME_LENGTH);
  const trimmedTitle = title.trim().slice(0, MAX_TITLE_LENGTH);
  const trimmedContent = content.trim().slice(0, MAX_CONTENT_LENGTH);

  if (!trimmedName || !trimmedTitle || !trimmedContent) {
    return Promise.reject(new Error("Missing required fields"));
  }

  return addDoc(collection(db, STORIES_COLLECTION), {
    name: trimmedName,
    title: trimmedTitle,
    content: trimmedContent,
    approved: false,
    createdAt: serverTimestamp(),
  });
}

export async function fetchApprovedStories() {
  const db = getDb();
  if (!db) return [];

  const q = query(
    collection(db, STORIES_COLLECTION),
    where("approved", "==", true),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
