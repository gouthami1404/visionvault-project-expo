import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth'
import { getFirestore, collection, doc, setDoc, getDoc, updateDoc, query, where, getDocs, serverTimestamp } from 'firebase/firestore'
import type { UserProfile } from '../types'

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

// Google provider
export const googleProvider = new GoogleAuthProvider()

// Authentication functions
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    const user = result.user
    
    // Create or update user profile in Firestore
    await createUserProfile(user.uid, {
      uid: user.uid,
      role: 'student',
      displayName: user.displayName || '',
      email: user.email || '',
      language: 'en',
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    return user
  } catch (error) {
    console.error('Google sign-in error:', error)
    throw error
  }
}

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    const user = result.user
    
    // Create user profile in Firestore
    await createUserProfile(user.uid, {
      uid: user.uid,
      role: 'student',
      displayName,
      email: user.email || '',
      language: 'en',
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    return user
  } catch (error) {
    console.error('Email sign-up error:', error)
    throw error
  }
}

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password)
    return result.user
  } catch (error) {
    console.error('Email sign-in error:', error)
    throw error
  }
}

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    console.error('Password reset error:', error)
    throw error
  }
}

export const logoutUser = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Logout error:', error)
    throw error
  }
}

// User profile functions
export const createUserProfile = async (uid: string, profile: UserProfile) => {
  try {
    await setDoc(doc(db, 'users', uid), profile)
  } catch (error) {
    console.error('Create profile error:', error)
    throw error
  }
}

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const docRef = doc(db, 'users', uid)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile
    } else {
      return null
    }
  } catch (error) {
    console.error('Get profile error:', error)
    throw error
  }
}

export const updateUserProfile = async (uid: string, updates: Partial<UserProfile>) => {
  try {
    const userRef = doc(db, 'users', uid)
    await updateDoc(userRef, {
      ...updates,
      updatedAt: new Date()
    })
  } catch (error) {
    console.error('Update profile error:', error)
    throw error
  }
}

// Catalog data functions
export const getCatalogData = async (collectionName: string) => {
  try {
    const q = query(collection(db, collectionName))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error(`Get ${collectionName} error:`, error)
    throw error
  }
}

// Recommendations functions
export const saveRecommendation = async (recommendation: any) => {
  try {
    const docRef = doc(collection(db, 'recommendations'))
    await setDoc(docRef, recommendation)
    return docRef.id
  } catch (error) {
    console.error('Save recommendation error:', error)
    throw error
  }
}

export const getUserRecommendations = async (uid: string) => {
  try {
    const q = query(collection(db, 'recommendations'), where('uid', '==', uid))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Get recommendations error:', error)
    throw error
  }
}

// Timeline functions
export const getTimelineData = async () => {
  try {
    const q = query(collection(db, 'timeline'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Get timeline error:', error)
    throw error
  }
}

// Saved items functions
export const saveCollege = async (uid: string, college: any) => {
  try {
    const docRef = doc(collection(db, 'users', uid, 'savedColleges'))
    await setDoc(docRef, college)
    return docRef.id
  } catch (error) {
    console.error('Save college error:', error)
    throw error
  }
}

export const getSavedColleges = async (uid: string) => {
  try {
    const q = query(collection(db, 'users', uid, 'savedColleges'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Get saved colleges error:', error)
    throw error
  }
}

export const saveMaterial = async (uid: string, material: any) => {
  try {
    const docRef = doc(collection(db, 'users', uid, 'savedMaterials'))
    await setDoc(docRef, material)
    return docRef.id
  } catch (error) {
    console.error('Save material error:', error)
    throw error
  }
}

export const getSavedMaterials = async (uid: string) => {
  try {
    const q = query(collection(db, 'users', uid, 'savedMaterials'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Get saved materials error:', error)
    throw error
  }
}

export const saveOnboardingData = async (uid: string, onboardingData: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'onboarding')
    await setDoc(docRef, {
      ...onboardingData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save onboarding data error:', error)
    throw error
  }
}

export const saveAssessmentResults = async (uid: string, assessmentResults: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'assessments')
    await setDoc(docRef, {
      ...assessmentResults,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save assessment results error:', error)
    throw error
  }
}

export const getAssessmentResults = async (uid: string) => {
  try {
    const q = query(collection(db, 'users', uid, 'assessments'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Get assessment results error:', error)
    throw error
  }
}

export const saveRecommendations = async (uid: string, recommendations: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'recommendations')
    await setDoc(docRef, {
      ...recommendations,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save recommendations error:', error)
    throw error
  }
}

// New domain-based analysis functions
export const saveDomainAnalysis = async (uid: string, domainAnalysis: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'domainAnalysis')
    await setDoc(docRef, {
      ...domainAnalysis,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save domain analysis error:', error)
    throw error
  }
}

export const saveCareerRecommendations = async (uid: string, careerRecommendations: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'careerRecommendations')
    await setDoc(docRef, {
      ...careerRecommendations,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save career recommendations error:', error)
    throw error
  }
}

export const saveSkillRecommendations = async (uid: string, skillRecommendations: any) => {
  try {
    const docRef = doc(db, 'users', uid, 'skillRecommendations')
    await setDoc(docRef, {
      ...skillRecommendations,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Save skill recommendations error:', error)
    throw error
  }
}

export const getDomainAnalysis = async (uid: string) => {
  try {
    const docRef = doc(db, 'users', uid, 'domainAnalysis')
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Get domain analysis error:', error)
    throw error
  }
}

export const getCareerRecommendations = async (uid: string) => {
  try {
    const docRef = doc(db, 'users', uid, 'careerRecommendations')
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Get career recommendations error:', error)
    throw error
  }
}

export const getSkillRecommendations = async (uid: string) => {
  try {
    const docRef = doc(db, 'users', uid, 'skillRecommendations')
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Get skill recommendations error:', error)
    throw error
  }
}
