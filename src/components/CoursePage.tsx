import React, { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { PlayCircle, Clock, CheckCircle, Video, FileText, HelpCircle, Lock, ChevronRight, Loader2 } from "lucide-react";
import { getCourse, getCourseModules, getModuleLessons, getUserProgress, Course, Module, Lesson, UserProgress } from '../services/courseService';
import { useAuth } from '../hooks/useAuth';

interface CoursePageProps {
  onStartLesson: (moduleIndex: number, lessonIndex: number) => void;
}

export function CoursePage({ onStartLesson }: CoursePageProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<(Module & { lessons: Lesson[] })[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { user } = useAuth();
  const courseId = 'multimedia-systems-course'; // Fixed course ID for now

  useEffect(() => {
    const loadCourseData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Load course data
        const courseData = await getCourse(courseId);
        if (!courseData) {
          setError('Course not found');
          return;
        }
        setCourse(courseData);
        
        // Load modules and their lessons
        const modulesData = await getCourseModules(courseId);
        const modulesWithLessons = await Promise.all(
          modulesData.map(async (module) => {
            const lessons = await getModuleLessons(courseId, module.id);
            return { ...module, lessons };
          })
        );
        setModules(modulesWithLessons);
        
        // Load user progress
        const progress = await getUserProgress(user.uid, courseId);
        setUserProgress(progress);
        
      } catch (err) {
        console.error('Error loading course data:', err);
        setError('Failed to load course data');
      } finally {
        setLoading(false);
      }
    };
    
    loadCourseData();
  }, [user, courseId]);

  // Helper functions for progress tracking
  const isLessonCompleted = (moduleId: string, lessonId: string) => {
    return userProgress.some(progress => 
      progress.moduleId === moduleId && progress.lessonId === lessonId
    );
  };

  const isLessonAccessible = (moduleIndex: number, lessonIndex: number) => {
    // First lesson of first module is always accessible
    if (moduleIndex === 0 && lessonIndex === 0) return true;

    const module = modules[moduleIndex];
    if (!module) return false;

    // Check if previous lesson is completed
    if (lessonIndex > 0) {
      const prevLesson = module.lessons[lessonIndex - 1];
      return isLessonCompleted(module.id, prevLesson.id);
    }

    // First lesson of a module - check if last lesson of previous module is completed
    if (moduleIndex > 0) {
      const prevModule = modules[moduleIndex - 1];
      const lastLesson = prevModule.lessons[prevModule.lessons.length - 1];
      return isLessonCompleted(prevModule.id, lastLesson.id);
    }

    return false;
  };

  const getModuleProgress = (moduleIndex: number) => {
    const module = modules[moduleIndex];
    if (!module) return 0;
    const completed = module.lessons.filter(lesson => 
      isLessonCompleted(module.id, lesson.id)
    ).length;
    return (completed / module.lessons.length) * 100;
  };

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalCompleted = userProgress.length;
  const overallProgress = totalLessons > 0 ? (totalCompleted / totalLessons) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading course content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-red-500">{error}</div>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div>Course not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <PlayCircle className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">LearnHub</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">Dashboard</Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Course Header */}
        <div className="mb-8">
          <div className="mb-4">
            <Badge variant="secondary" className="mb-2">Course</Badge>
            <h1 className="text-3xl font-medium mb-2">{course.title}</h1>
            <p className="text-muted-foreground mb-4">{course.description}</p>
          </div>

          {/* Course Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div>
              <div className="text-2xl font-medium">{totalLessons}</div>
              <div className="text-sm text-muted-foreground">Total Lessons</div>
            </div>
            <div>
              <div className="text-2xl font-medium">{course.duration}</div>
              <div className="text-sm text-muted-foreground">Duration</div>
            </div>
            <div>
              <div className="text-2xl font-medium">{totalCompleted}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-medium">{Math.round(overallProgress)}%</div>
              <div className="text-sm text-muted-foreground">Progress</div>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(overallProgress)}% complete</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
          </div>
        </div>

        {/* Course Modules */}
        <div className="space-y-6">
          <h2 className="text-2xl font-medium">Course Content</h2>
          
          <Accordion type="multiple" defaultValue={["module-0", "module-1"]} className="space-y-4">
            {modules.map((module, moduleIndex) => (
              <AccordionItem key={moduleIndex} value={`module-${moduleIndex}`} className="border border-border rounded-lg">
                <Card className="border-0">
                  <AccordionTrigger className="p-0 hover:no-underline">
                    <CardHeader className="w-full">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-start gap-4">
                          <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-lg">
                            {moduleIndex + 1}
                          </div>
                          <div className="text-left">
                            <CardTitle className="text-lg">{module.title}</CardTitle>
                            <CardDescription className="text-left">
                              {module.description} • {module.lessons.length} lessons • {module.duration}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-medium">
                              {Math.round(getModuleProgress(moduleIndex))}%
                            </div>
                            <Progress value={getModuleProgress(moduleIndex)} className="w-16 h-2" />
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </AccordionTrigger>
                  
                  <AccordionContent>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {module.lessons.map((lesson, lessonIndex) => {
                          const isCompleted = isLessonCompleted(module.id, lesson.id);
                          const isAccessible = isLessonAccessible(moduleIndex, lessonIndex);
                          
                          return (
                            <div
                              key={lesson.id}
                              className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                                isAccessible 
                                  ? 'hover:bg-muted/50 cursor-pointer border-border' 
                                  : 'opacity-50 cursor-not-allowed border-muted'
                              } ${isCompleted ? 'bg-green-50 border-green-200' : ''}`}
                              onClick={() => isAccessible && onStartLesson(moduleIndex, lessonIndex)}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                                  isCompleted 
                                    ? 'bg-green-100 text-green-600' 
                                    : isAccessible 
                                      ? 'bg-muted text-muted-foreground' 
                                      : 'bg-muted text-muted-foreground/50'
                                }`}>
                                  {isCompleted ? (
                                    <CheckCircle className="h-4 w-4" />
                                  ) : !isAccessible ? (
                                    <Lock className="h-4 w-4" />
                                  ) : lesson.type === 'video' ? (
                                    <Video className="h-4 w-4" />
                                  ) : lesson.type === 'project' ? (
                                    <FileText className="h-4 w-4" />
                                  ) : (
                                    <PlayCircle className="h-4 w-4" />
                                  )}
                                </div>
                                <div>
                                  <div className="font-medium">{lesson.title}</div>
                                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Clock className="h-3 w-3" />
                                    {lesson.duration}
                                    {lesson.quiz && lesson.quiz.questions.length > 0 && (
                                      <>
                                        <span>•</span>
                                        <HelpCircle className="h-3 w-3" />
                                        <span>Quiz</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                              
                              {isAccessible && (
                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}