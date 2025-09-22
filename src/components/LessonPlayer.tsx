import React, { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { PlayCircle, Pause, Volume2, Maximize, ChevronLeft, ChevronRight, CheckCircle, Menu, X, SkipForward, Loader2 } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getLesson, getCourseModules, getModuleLessons, markLessonComplete, getLessonProgress, Lesson, Module } from '../services/courseService';
import { useAuth } from '../hooks/useAuth';

interface LessonPlayerProps {
  moduleIndex: number;
  lessonIndex: number;
  onTakeQuiz: () => void;
  onBackToCourse: () => void;
}

export function LessonPlayer({ moduleIndex, lessonIndex, onTakeQuiz, onBackToCourse }: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [progress, setProgress] = useState(35); // Video progress
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Firebase data states
  const [modules, setModules] = useState<(Module & { lessons: Lesson[] })[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentModule, setCurrentModule] = useState<Module | null>(null);
  
  const { user } = useAuth();
  const courseId = 'multimedia-systems-course'; // Fixed course ID
  
  useEffect(() => {
    const loadLessonData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Load modules with lessons
        const modulesData = await getCourseModules(courseId);
        const modulesWithLessons = await Promise.all(
          modulesData.map(async (module) => {
            const lessons = await getModuleLessons(courseId, module.id);
            return { ...module, lessons };
          })
        );
        setModules(modulesWithLessons);
        
        // Set current module and lesson
        if (modulesWithLessons[moduleIndex]) {
          const module = modulesWithLessons[moduleIndex];
          setCurrentModule(module);
          if (module.lessons[lessonIndex]) {
            const lesson = module.lessons[lessonIndex];
            setCurrentLesson(lesson);
            
            // Check if lesson is already completed
            const lessonProgress = await getLessonProgress(user.uid, courseId, module.id, lesson.id);
            setIsCompleted(!!lessonProgress);
          }
        }
        
      } catch (err) {
        console.error('Error loading lesson data:', err);
        setError('Failed to load lesson data');
      } finally {
        setLoading(false);
      }
    };
    
    loadLessonData();
  }, [user, moduleIndex, lessonIndex, courseId]);
  
  const slides = [
    {
      title: "What is Multimedia?",
      content: "Multimedia refers to the integration of multiple forms of content such as text, audio, images, animations, video, and interactive content."
    },
    {
      title: "Components of Multimedia",
      content: "• Text\n• Audio\n• Images\n• Video\n• Animation\n• Interactive Elements"
    },
    {
      title: "Multimedia Applications",
      content: "• Education and E-learning\n• Entertainment\n• Business Presentations\n• Web Development\n• Mobile Applications"
    },
    {
      title: "Key Characteristics",
      content: "• Non-linearity\n• Interactivity\n• Digital Integration\n• User Control\n• Multi-sensory Experience"
    }
  ];

  const handleMarkComplete = async () => {
    if (!user || !currentModule || !currentLesson) return;
    
    try {
      await markLessonComplete(user.uid, courseId, currentModule.id, currentLesson.id);
      setIsCompleted(true);
    } catch (error) {
      console.error('Error marking lesson complete:', error);
    }
  };

  const handleNextLesson = () => {
    // Logic to navigate to next lesson
    onBackToCourse();
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading lesson...</p>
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

  if (!currentLesson || !currentModule) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div>Lesson not found</div>
          <Button onClick={onBackToCourse}>Back to Course</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
            <div className="flex items-center space-x-2">
              <PlayCircle className="h-8 w-8 text-primary" />
              <span className="text-xl font-medium">LearnHub</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={onBackToCourse}>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Course
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 border-r border-border bg-muted/30 overflow-hidden`}>
          <div className="p-6">
            <div className="mb-6">
              <div className="text-sm text-muted-foreground mb-1">Module {moduleIndex + 1}</div>
              <h3 className="font-medium text-lg">{currentModule?.title}</h3>
            </div>

            <div className="space-y-2">
              {currentModule?.lessons.map((lesson, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    index === lessonIndex 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'hover:bg-muted border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{lesson.title}</div>
                      <div className={`text-xs ${
                        index === lessonIndex ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}>
                        {lesson.duration}
                      </div>
                    </div>
                    {index < lessonIndex && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 grid lg:grid-cols-3 gap-6 p-6">
            {/* Video Player */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <div className="relative bg-black aspect-video">
                  {currentLesson?.videoUrl ? (
                    <video 
                      src={currentLesson.videoUrl}
                      className="w-full h-full object-cover"
                      controls={false}
                      poster="https://images.unsplash.com/photo-1727451139462-cd34008cd50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzU4MDc5NDY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    />
                  ) : (
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1727451139462-cd34008cd50b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzU4MDc5NDY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Video lesson"
                      className="w-full h-full object-cover"
                    />
                  )}
                  
                  {/* Video Controls Overlay */}
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="w-16 h-16 rounded-full"
                      onClick={togglePlay}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <PlayCircle className="h-6 w-6" />
                      )}
                    </Button>
                  </div>

                  {/* Bottom Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="space-y-3">
                      <Progress value={progress} className="h-1" />
                      <div className="flex items-center justify-between text-white text-sm">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/20"
                            onClick={togglePlay}
                          >
                            {isPlaying ? <Pause className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                          </Button>
                          <span>05:23 / 15:23</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                            <Volume2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                            <Maximize className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Lesson Info */}
              <Card className="mt-6">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{currentLesson?.title}</CardTitle>
                      <div className="text-muted-foreground mt-2">
                        Module {moduleIndex + 1} • Lesson {lessonIndex + 1} • {currentLesson?.duration}
                      </div>
                    </div>
                    {isCompleted ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    ) : (
                      <Button onClick={handleMarkComplete}>
                        Mark as Complete
                      </Button>
                    )}
                  </div>
                </CardHeader>
              </Card>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button variant="outline" disabled>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous Lesson
                </Button>
                
                <div className="flex gap-3">
                  {currentLesson?.quiz && currentLesson.quiz.questions.length > 0 && (
                    <Button variant="outline" onClick={onTakeQuiz}>
                      <SkipForward className="h-4 w-4 mr-2" />
                      Take Quiz
                    </Button>
                  )}
                  <Button onClick={handleNextLesson}>
                    Next Lesson
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Slides Panel */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Lesson Slides</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(currentLesson?.slides || slides).map((slide, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                          index === currentSlide 
                            ? 'bg-primary/10 border-primary' 
                            : 'hover:bg-muted border-border'
                        }`}
                        onClick={() => setCurrentSlide(index)}
                      >
                        <div className="font-medium text-sm mb-2">{slide.title}</div>
                        <div className="text-xs text-muted-foreground line-clamp-3">
                          {slide.content}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Current Slide Detail */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Slide {currentSlide + 1}</CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const slideData = currentLesson?.slides || slides;
                    const currentSlideData = slideData[currentSlide];
                    return (
                      <>
                        <h3 className="font-medium mb-3">{currentSlideData?.title}</h3>
                        <div className="text-sm text-muted-foreground whitespace-pre-line">
                          {currentSlideData?.content}
                        </div>
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}