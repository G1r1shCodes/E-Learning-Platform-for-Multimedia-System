import React, { useState } from 'react';
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Progress } from "./components/ui/progress";
import { Badge } from "./components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Separator } from "./components/ui/separator";
import { PlayCircle, Clock, Users, CheckCircle, BookOpen, Video, FileText, HelpCircle, ChevronRight, Menu, X, Play, SkipForward, Volume2, Loader2 } from "lucide-react";
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { HomePage } from './components/HomePage';
import { Dashboard } from './components/Dashboard';
import { CoursePage } from './components/CoursePage';
import { LessonPlayer } from './components/LessonPlayer';
import { QuizInterface } from './components/QuizInterface';
import { QuizResults } from './components/QuizResults';
import { useAuth } from './hooks/useAuth';
import { logOut } from './services/authService';

type Screen = 'home' | 'dashboard' | 'course' | 'lesson' | 'quiz' | 'results';

interface QuizAnswer {
  questionId: number;
  answer: string;
}

interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: QuizAnswer[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [currentLesson, setCurrentLesson] = useState(0);
  const [currentModule, setCurrentModule] = useState(0);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  
  // Use Firebase auth hook
  const { user, userData, loading, isAuthenticated } = useAuth();

  const handleAuthSuccess = () => {
    setCurrentScreen('dashboard');
  };

  const handleLogout = async () => {
    try {
      await logOut();
      setCurrentScreen('home');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleStartCourse = () => {
    setCurrentScreen('course');
  };

  const handleStartLesson = (moduleIndex: number, lessonIndex: number) => {
    setCurrentModule(moduleIndex);
    setCurrentLesson(lessonIndex);
    setCurrentScreen('lesson');
  };

  const handleStartQuiz = () => {
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    setCurrentScreen('results');
  };

  const handleContinueAfterQuiz = () => {
    // Move to next lesson or module
    setCurrentScreen('course');
  };

  const handleRetakeQuiz = () => {
    setCurrentScreen('quiz');
  };

  // Auto-redirect authenticated users to dashboard
  React.useEffect(() => {
    if (isAuthenticated && currentScreen === 'home') {
      setCurrentScreen('dashboard');
    }
  }, [isAuthenticated, currentScreen]);

  const renderScreen = () => {
    if (loading) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      );
    }

    switch (currentScreen) {
      case 'home':
        return <HomePage onAuthSuccess={handleAuthSuccess} onEnroll={handleStartCourse} />;
      case 'dashboard':
        return <Dashboard userData={userData} onContinue={handleStartCourse} onLogout={handleLogout} />;
      case 'course':
        return <CoursePage onStartLesson={handleStartLesson} />;
      case 'lesson':
        return <LessonPlayer 
          moduleIndex={currentModule} 
          lessonIndex={currentLesson}
          onTakeQuiz={handleStartQuiz}
          onBackToCourse={() => setCurrentScreen('course')}
        />;
      case 'quiz':
        return <QuizInterface onComplete={handleQuizComplete} />;
      case 'results':
        return <QuizResults 
          result={quizResult} 
          onContinue={handleContinueAfterQuiz}
          onRetake={handleRetakeQuiz}
        />;
      default:
        return <HomePage onAuthSuccess={handleAuthSuccess} onEnroll={handleStartCourse} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
    </div>
  );
}