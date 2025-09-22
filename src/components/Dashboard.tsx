import React, { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { PlayCircle, Clock, CheckCircle, BookOpen, TrendingUp, Calendar, LogOut, Loader2 } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { UserData } from '../services/authService';
import { getCourse, getUserProgress, getCourseModules, getModuleLessons, Course, UserProgress, calculateProgress } from '../services/courseService';
import { useAuth } from '../hooks/useAuth';

interface DashboardProps {
  userData: UserData | null;
  onContinue: () => void;
  onLogout: () => void;
}

export function Dashboard({ userData, onContinue, onLogout }: DashboardProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalLessons, setTotalLessons] = useState(0);
  
  const { user } = useAuth();
  const courseId = 'multimedia-systems-course';
  
  useEffect(() => {
    const loadDashboardData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        
        // Load course data
        const courseData = await getCourse(courseId);
        setCourse(courseData);
        
        // Load user progress
        const progress = await getUserProgress(user.uid, courseId);
        setUserProgress(progress);
        
        // Calculate total lessons
        if (courseData) {
          const modules = await getCourseModules(courseId);
          const modulesWithLessons = await Promise.all(
            modules.map(async (module) => {
              const lessons = await getModuleLessons(courseId, module.id);
              return lessons.length;
            })
          );
          setTotalLessons(modulesWithLessons.reduce((sum, count) => sum + count, 0));
        }
        
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadDashboardData();
  }, [user, courseId]);
  
  const completedLessons = userProgress.length;
  const progressPercentage = calculateProgress(totalLessons, completedLessons);
  
  const enrolledCourses = course ? [{
    id: course.id,
    title: course.title,
    progress: progressPercentage,
    totalLessons: totalLessons,
    completedLessons: completedLessons,
    estimatedTime: `${Math.max(1, Math.ceil((totalLessons - completedLessons) * 0.5))} hours remaining`,
    image: course.thumbnail
  }] : [];

  const recentActivity = [
    {
      type: "completed",
      title: "Audio Compression Techniques",
      course: "Multimedia Systems",
      date: "2 days ago"
    },
    {
      type: "quiz",
      title: "Video Production Quiz",
      course: "Multimedia Systems", 
      date: "3 days ago",
      score: 87
    },
    {
      type: "started",
      title: "Interactive Media Basics",
      course: "Multimedia Systems",
      date: "1 week ago"
    }
  ];

  const achievements = [
    {
      title: "Quick Learner",
      description: "Completed 5 lessons in one day",
      icon: TrendingUp,
      earned: true
    },
    {
      title: "Quiz Master",
      description: "Scored 90% or higher on 3 quizzes",
      icon: CheckCircle,
      earned: false
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <PlayCircle className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">LearnHub</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground">Welcome back, {userData?.name?.split(' ')[0]}</span>
            <Button variant="outline" size="sm" onClick={onLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-medium">
                {userData?.name?.charAt(0) || 'U'}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium mb-2">Your Learning Dashboard</h1>
          <p className="text-muted-foreground">
            Continue your journey and track your progress
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Enrolled Courses */}
            <section>
              <h2 className="text-xl font-medium mb-6">Your Courses</h2>
              <div className="grid gap-6">
                {enrolledCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden">
                    <div className="flex flex-col lg:flex-row">
                      <div className="lg:w-48 h-48 lg:h-auto">
                        <ImageWithFallback
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="mb-2">{course.title}</CardTitle>
                              <CardDescription>
                                {course.completedLessons} of {course.totalLessons} lessons completed
                              </CardDescription>
                            </div>
                            <Badge variant="secondary">In Progress</Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Progress</span>
                              <span>{course.progress}% complete</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {course.estimatedTime}
                            </div>
                            <Button onClick={onContinue} className="px-6">
                              Continue Learning
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* Recent Activity */}
            <section>
              <h2 className="text-xl font-medium mb-6">Recent Activity</h2>
              <Card>
                <CardContent className="p-0">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-6 border-b border-border last:border-b-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'completed' ? 'bg-green-100 text-green-600' :
                        activity.type === 'quiz' ? 'bg-blue-100 text-blue-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {activity.type === 'completed' && <CheckCircle className="h-4 w-4" />}
                        {activity.type === 'quiz' && <BookOpen className="h-4 w-4" />}
                        {activity.type === 'started' && <PlayCircle className="h-4 w-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{activity.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {activity.course} • {activity.date}
                          {activity.score && ` • Score: ${activity.score}%`}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Study Stats */}
            <Card>
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Study Time</span>
                  <span className="font-medium">4.5 hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Lessons</span>
                  <span className="font-medium">8 completed</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Quizzes</span>
                  <span className="font-medium">3 passed</span>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className={`flex items-start gap-3 p-3 rounded-lg border ${
                    achievement.earned ? 'bg-green-50 border-green-200' : 'bg-muted/30 border-border'
                  }`}>
                    <achievement.icon className={`h-5 w-5 mt-0.5 ${
                      achievement.earned ? 'text-green-600' : 'text-muted-foreground'
                    }`} />
                    <div className="flex-1">
                      <div className={`font-medium ${!achievement.earned && 'text-muted-foreground'}`}>
                        {achievement.title}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {achievement.description}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Study Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Study Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground mb-4">
                  Recommended: 30 minutes daily
                </div>
                <Button variant="outline" className="w-full">
                  Set Study Goals
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}