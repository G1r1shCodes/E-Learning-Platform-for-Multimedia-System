// src/services/authService.ts
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User,
  updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export interface UserData {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  createdAt: Date;
  enrolledCourses?: string[];
}

// Google provider
const googleProvider = new GoogleAuthProvider();

// Sign up with email and password
export const signUpWithEmail = async (email: string, password: string, name: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Update the user's display name
    await updateProfile(user, {
      displayName: name
    });
    
    // Create user document in Firestore
    const userData: UserData = {
      uid: user.uid,
      name: name,
      email: user.email!,
      photoURL: user.photoURL || undefined,
      createdAt: new Date(),
      enrolledCourses: []
    };
    
    await setDoc(doc(db, "users", user.uid), userData);
    
    return { user, userData };
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));
    const userData = userDoc.exists() ? userDoc.data() as UserData : null;
    
    return { user, userData };
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Sign in with Google
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user document exists, create if not
    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);
    
    let userData: UserData;
    
    if (!userDoc.exists()) {
      // Create new user document
      userData = {
        uid: user.uid,
        name: user.displayName || "Google User",
        email: user.email!,
        photoURL: user.photoURL || undefined,
        createdAt: new Date(),
        enrolledCourses: []
      };
      await setDoc(userDocRef, userData);
    } else {
      userData = userDoc.data() as UserData;
    }
    
    return { user, userData };
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Sign out
export const logOut = async () => {
  try {
    await signOut(auth);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Auth state listener
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Get current user data from Firestore
export const getCurrentUserData = async (uid: string): Promise<UserData | null> => {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    return userDoc.exists() ? userDoc.data() as UserData : null;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
};