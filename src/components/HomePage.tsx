import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { PlayCircle, Clock, Users, CheckCircle, BookOpen, Video, FileText, HelpCircle, Star, Loader2, AlertCircle } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { signInWithEmail, signUpWithEmail, signInWithGoogle } from '../services/authService';
import { Alert, AlertDescription } from './ui/alert';

interface HomePageProps {
  onAuthSuccess: () => void;
  onEnroll: () => void;
}

export function HomePage({ onAuthSuccess, onEnroll }: HomePageProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState({ login: false, signup: false, google: false });
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!loginForm.email || !loginForm.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading({ ...loading, login: true });
    setError('');

    try {
      await signInWithEmail(loginForm.email, loginForm.password);
      setIsLoginOpen(false);
      onAuthSuccess();
    } catch (error: any) {
      setError(error.message || 'Login failed');
    } finally {
      setLoading({ ...loading, login: false });
    }
  };

  const handleSignup = async () => {
    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      setError('Please fill in all fields');
      return;
    }

    if (signupForm.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading({ ...loading, signup: true });
    setError('');

    try {
      await signUpWithEmail(signupForm.email, signupForm.password, signupForm.name);
      setIsLoginOpen(false);
      onAuthSuccess();
    } catch (error: any) {
      setError(error.message || 'Signup failed');
    } finally {
      setLoading({ ...loading, signup: false });
    }
  };

  const handleGoogleLogin = async () => {
    setLoading({ ...loading, google: true });
    setError('');

    try {
      await signInWithGoogle();
      setIsLoginOpen(false);
      onAuthSuccess();
    } catch (error: any) {
      setError(error.message || 'Google login failed');
    } finally {
      setLoading({ ...loading, google: false });
    }
  };

  const courseModules = [
    {
      title: "Introduction to Multimedia",
      lessons: 4,
      duration: "2 hours",
      description: "Fundamentals of multimedia systems and digital media"
    },
    {
      title: "Audio Production",
      lessons: 6,
      duration: "3 hours",
      description: "Recording, editing, and mastering digital audio"
    },
    {
      title: "Video Production",
      lessons: 8,
      duration: "4 hours",
      description: "Video capture, editing, and compression techniques"
    },
    {
      title: "Interactive Media",
      lessons: 5,
      duration: "2.5 hours",
      description: "Creating engaging interactive multimedia experiences"
    },
    {
      title: "Web Multimedia",
      lessons: 7,
      duration: "3.5 hours",
      description: "Multimedia integration for web applications"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <PlayCircle className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">LearnHub</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#course" className="text-muted-foreground hover:text-foreground transition-colors">Course</a>
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
          </div>

          <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">Sign In</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <Tabs defaultValue="login">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Sign In</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
                
                <TabsContent value="login" className="space-y-4">
                  <DialogHeader>
                    <DialogTitle>Welcome back</DialogTitle>
                    <DialogDescription>
                      Sign in to continue your learning journey
                    </DialogDescription>
                  </DialogHeader>
                  
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="Enter your email"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                        disabled={loading.login}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="Enter your password"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                        disabled={loading.login}
                      />
                    </div>
                    <Button onClick={handleLogin} className="w-full" disabled={loading.login}>
                      {loading.login ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Signing In...
                        </>
                      ) : (
                        'Sign In'
                      )}
                    </Button>
                    <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={loading.google}>
                      {loading.google ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Connecting...
                        </>
                      ) : (
                        'Continue with Google'
                      )}
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="signup" className="space-y-4">
                  <DialogHeader>
                    <DialogTitle>Create account</DialogTitle>
                    <DialogDescription>
                      Join thousands of learners mastering multimedia systems
                    </DialogDescription>
                  </DialogHeader>
                  
                  {error && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        type="text" 
                        placeholder="Enter your full name"
                        value={signupForm.name}
                        onChange={(e) => setSignupForm({...signupForm, name: e.target.value})}
                        disabled={loading.signup}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input 
                        id="signup-email" 
                        type="email" 
                        placeholder="Enter your email"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
                        disabled={loading.signup}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <Input 
                        id="signup-password" 
                        type="password" 
                        placeholder="Create a password (min 6 characters)"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
                        disabled={loading.signup}
                      />
                    </div>
                    <Button onClick={handleSignup} className="w-full" disabled={loading.signup}>
                      {loading.signup ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating Account...
                        </>
                      ) : (
                        'Create Account'
                      )}
                    </Button>
                    <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={loading.google}>
                      {loading.google ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Connecting...
                        </>
                      ) : (
                        'Continue with Google'
                      )}
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Star className="w-3 h-3 mr-1" />
                  #1 Multimedia Course
                </Badge>
                <h1 className="text-4xl lg:text-5xl font-medium tracking-tight">
                  The Complete Guide to{' '}
                  <span className="text-primary">Multimedia Systems</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Master digital media production, from audio and video to interactive experiences. 
                  Build professional skills with hands-on projects and real-world applications.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span>15+ hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>12,000+ students</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-muted-foreground" />
                  <span>30 lessons</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" onClick={onEnroll}>
                  Enroll Now
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Preview Course
                </Button>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1726462987391-fbb6991a8248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aW1lZGlhJTIwdGVjaG5vbG9neSUyMGNvbXB1dGVyfGVufDF8fHx8MTc1ODEyOTY3NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Multimedia technology workspace"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section id="course" className="py-16 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium mb-4">Course Modules</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive curriculum designed to take you from beginner to multimedia professional
            </p>
          </div>

          <div className="grid gap-6">
            {courseModules.map((module, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-sm bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center">
                        {index + 1}
                      </span>
                      {module.title}
                    </CardTitle>
                    <CardDescription>{module.description}</CardDescription>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Video className="h-4 w-4" />
                      {module.lessons} lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {module.duration}
                    </span>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium mb-4">Why Choose This Course</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Video className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="mb-2">Hands-on Projects</h3>
                <p className="text-muted-foreground">
                  Build real multimedia projects throughout the course
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="mb-2">Industry Tools</h3>
                <p className="text-muted-foreground">
                  Learn with professional software and workflows
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <HelpCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="mb-2">Expert Support</h3>
                <p className="text-muted-foreground">
                  Get help from experienced multimedia professionals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-16 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium mb-4">What Students Say</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4">
                  "This course transformed my understanding of multimedia systems. The projects were 
                  challenging but incredibly rewarding."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div>
                    <div className="font-medium">Sarah Chen</div>
                    <div className="text-sm text-muted-foreground">Digital Media Student</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4">
                  "Perfect for professionals looking to upskill. Clear explanations and practical 
                  examples that I could apply immediately at work."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div>
                    <div className="font-medium">Mike Rodriguez</div>
                    <div className="text-sm text-muted-foreground">Software Engineer</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <PlayCircle className="h-6 w-6 text-primary" />
            <span className="text-lg font-medium">LearnHub</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 LearnHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}