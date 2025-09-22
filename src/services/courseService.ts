// src/services/courseService.ts
import { 
  doc, 
  getDoc, 
  collection, 
  getDocs, 
  query, 
  orderBy, 
  where,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';

// Types for course data
export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  rating: number;
  studentsEnrolled: number;
  price: number;
  thumbnail: string;
  createdAt: any;
  moduleCount: number;
  totalLessons: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  order: number;
  lessonCount: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  order: number;
  type: string;
  videoUrl?: string;
  slides?: Array<{
    title: string;
    content: string;
  }>;
  quiz?: {
    questions: Array<{
      id: number;
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }>;
  };
}

export interface UserProgress {
  userId: string;
  courseId: string;
  moduleId: string;
  lessonId: string;
  completedAt: any;
  quizScore?: number;
  timeSpent?: number;
}

// Course operations
export const getCourse = async (courseId: string): Promise<Course | null> => {
  try {
    const courseDoc = await getDoc(doc(db, 'courses', courseId));
    if (courseDoc.exists()) {
      return { id: courseDoc.id, ...courseDoc.data() } as Course;
    }
    return null;
  } catch (error) {
    console.error('Error fetching course:', error);
    return null;
  }
};

export const getCourseModules = async (courseId: string): Promise<Module[]> => {
  try {
    const modulesQuery = query(
      collection(db, 'courses', courseId, 'modules'),
      orderBy('order', 'asc')
    );
    const modulesSnapshot = await getDocs(modulesQuery);
    return modulesSnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    })) as Module[];
  } catch (error) {
    console.error('Error fetching modules:', error);
    return [];
  }
};

export const getModuleLessons = async (courseId: string, moduleId: string): Promise<Lesson[]> => {
  try {
    const lessonsQuery = query(
      collection(db, 'courses', courseId, 'modules', moduleId, 'lessons'),
      orderBy('order', 'asc')
    );
    const lessonsSnapshot = await getDocs(lessonsQuery);
    return lessonsSnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    })) as Lesson[];
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return [];
  }
};

export const getLesson = async (courseId: string, moduleId: string, lessonId: string): Promise<Lesson | null> => {
  try {
    const lessonDoc = await getDoc(doc(db, 'courses', courseId, 'modules', moduleId, 'lessons', lessonId));
    if (lessonDoc.exists()) {
      return { id: lessonDoc.id, ...lessonDoc.data() } as Lesson;
    }
    return null;
  } catch (error) {
    console.error('Error fetching lesson:', error);
    return null;
  }
};

// Progress operations
export const markLessonComplete = async (
  userId: string, 
  courseId: string, 
  moduleId: string, 
  lessonId: string,
  quizScore?: number,
  timeSpent?: number
): Promise<void> => {
  try {
    const progressData: UserProgress = {
      userId,
      courseId,
      moduleId,
      lessonId,
      completedAt: serverTimestamp(),
      quizScore,
      timeSpent
    };

    await setDoc(
      doc(db, 'users', userId, 'progress', `${courseId}_${moduleId}_${lessonId}`),
      progressData
    );
  } catch (error) {
    console.error('Error marking lesson complete:', error);
    throw error;
  }
};

export const getUserProgress = async (userId: string, courseId: string): Promise<UserProgress[]> => {
  try {
    const progressQuery = query(
      collection(db, 'users', userId, 'progress'),
      where('courseId', '==', courseId)
    );
    const progressSnapshot = await getDocs(progressQuery);
    return progressSnapshot.docs.map(doc => doc.data()) as UserProgress[];
  } catch (error) {
    console.error('Error fetching user progress:', error);
    return [];
  }
};

export const getLessonProgress = async (
  userId: string, 
  courseId: string, 
  moduleId: string, 
  lessonId: string
): Promise<UserProgress | null> => {
  try {
    const progressDoc = await getDoc(
      doc(db, 'users', userId, 'progress', `${courseId}_${moduleId}_${lessonId}`)
    );
    if (progressDoc.exists()) {
      return progressDoc.data() as UserProgress;
    }
    return null;
  } catch (error) {
    console.error('Error fetching lesson progress:', error);
    return null;
  }
};

// Enrollment operations
export const enrollUserInCourse = async (userId: string, courseId: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      enrolledCourses: arrayUnion(courseId)
    });
  } catch (error) {
    console.error('Error enrolling user in course:', error);
    throw error;
  }
};

export const unenrollUserFromCourse = async (userId: string, courseId: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      enrolledCourses: arrayRemove(courseId)
    });
  } catch (error) {
    console.error('Error unenrolling user from course:', error);
    throw error;
  }
};

export const isUserEnrolledInCourse = async (userId: string, courseId: string): Promise<boolean> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      const userData = userDoc.data();
      return userData.enrolledCourses?.includes(courseId) || false;
    }
    return false;
  } catch (error) {
    console.error('Error checking enrollment status:', error);
    return false;
  }
};

// Helper functions
export const calculateProgress = (totalLessons: number, completedLessons: number): number => {
  return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} minutes`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours} hours`;
};

// Quiz result operations
export const saveQuizResult = async (
  userId: string,
  courseId: string,
  moduleId: string,
  lessonId: string,
  score: number,
  totalQuestions: number,
  answers: any[]
): Promise<void> => {
  try {
    const quizData = {
      userId,
      courseId,
      moduleId,
      lessonId,
      score,
      totalQuestions,
      answers,
      completedAt: serverTimestamp()
    };

    await setDoc(
      doc(db, 'users', userId, 'quizResults', `${courseId}_${moduleId}_${lessonId}`),
      quizData
    );
  } catch (error) {
    console.error('Error saving quiz result:', error);
    throw error;
  }
};

export const getQuizResult = async (
  userId: string,
  courseId: string,
  moduleId: string,
  lessonId: string
): Promise<any | null> => {
  try {
    const quizDoc = await getDoc(
      doc(db, 'users', userId, 'quizResults', `${courseId}_${moduleId}_${lessonId}`)
    );
    if (quizDoc.exists()) {
      return quizDoc.data();
    }
    return null;
  } catch (error) {
    console.error('Error fetching quiz result:', error);
    return null;
  }
};
