import React from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle, XCircle, RefreshCw, ChevronRight, Trophy, Target, RotateCcw } from "lucide-react";

interface QuizAnswer {
  questionId: number;
  answer: string;
}

interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: QuizAnswer[];
}

interface QuizResultsProps {
  result: QuizResult | null;
  onContinue: () => void;
  onRetake: () => void;
}

export function QuizResults({ result, onContinue, onRetake }: QuizResultsProps) {
  if (!result) return null;

  const questions = [
    {
      id: 1,
      question: "What does multimedia primarily refer to?",
      options: [
        "Only video and audio content",
        "The integration of multiple forms of content including text, audio, images, and video",
        "Just interactive web applications",
        "Computer graphics and animations only"
      ],
      correct: 1
    },
    {
      id: 2,
      question: "Which of the following is NOT a key characteristic of multimedia?",
      options: [
        "Interactivity",
        "Non-linearity", 
        "Single media format",
        "User control"
      ],
      correct: 2
    },
    {
      id: 3,
      question: "In multimedia applications, what does 'non-linearity' mean?",
      options: [
        "Content must be viewed in a specific sequence",
        "Users can navigate content in any order they choose",
        "Only audio content is included",
        "The application cannot be interactive"
      ],
      correct: 1
    },
    {
      id: 4,
      question: "Which multimedia component is most important for accessibility?",
      options: [
        "High-resolution images",
        "Complex animations",
        "Text alternatives and captions",
        "Background music"
      ],
      correct: 2
    },
    {
      id: 5,
      question: "What is a key benefit of using multimedia in education?",
      options: [
        "It's always cheaper than traditional methods",
        "It appeals to different learning styles and increases engagement",
        "It eliminates the need for instructors",
        "It only works with advanced technology"
      ],
      correct: 1
    }
  ];

  const correctAnswers = result.answers.filter((answer, index) => {
    const question = questions.find(q => q.id === answer.questionId);
    return question && parseInt(answer.answer) === question.correct;
  }).length;

  const isPassed = result.score >= 70;
  const encouragementMessage = isPassed 
    ? "Excellent work! You've demonstrated a solid understanding of multimedia fundamentals."
    : "Don't worry! Learning takes practice. Review the lesson content and try again.";

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-blue-600"; 
    return "text-orange-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { text: "Excellent", className: "bg-green-100 text-green-700" };
    if (score >= 70) return { text: "Good", className: "bg-blue-100 text-blue-700" };
    return { text: "Needs Improvement", className: "bg-orange-100 text-orange-700" };
  };

  const scoreBadge = getScoreBadge(result.score);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">Quiz Results</span>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Results Header */}
        <div className="text-center mb-8">
          <div className={`text-6xl font-medium mb-4 ${getScoreColor(result.score)}`}>
            {result.score}%
          </div>
          <Badge className={scoreBadge.className}>
            {scoreBadge.text}
          </Badge>
          <h1 className="text-2xl font-medium mt-4 mb-2">
            {isPassed ? "Congratulations!" : "Keep Learning!"}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {encouragementMessage}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Score Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-2xl font-medium">{correctAnswers}/{result.totalQuestions}</div>
                  <div className="text-sm text-muted-foreground">Correct Answers</div>
                </div>
                
                <div>
                  <div className="text-2xl font-medium">{result.score}%</div>
                  <div className="text-sm text-muted-foreground">Final Score</div>
                </div>
                
                <div>
                  <div className="text-2xl font-medium">70%</div>
                  <div className="text-sm text-muted-foreground">Required to Pass</div>
                </div>

                <div className="pt-4 space-y-3">
                  {isPassed ? (
                    <Button onClick={onContinue} className="w-full">
                      Continue to Next Module
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={onRetake} className="w-full">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Retake Quiz
                    </Button>
                  )}
                  
                  <Button variant="outline" onClick={onRetake} className="w-full">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Review & Retake
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Results */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Question Review</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {questions.map((question, index) => {
                    const userAnswer = result.answers.find(a => a.questionId === question.id);
                    const userAnswerIndex = userAnswer ? parseInt(userAnswer.answer) : -1;
                    const isCorrect = userAnswerIndex === question.correct;
                    
                    return (
                      <div key={question.id} className={`p-4 rounded-lg border ${
                        isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                      }`}>
                        <div className="flex items-start gap-3 mb-3">
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium mb-2">
                              Question {index + 1}: {question.question}
                            </div>
                            
                            <div className="space-y-2">
                              <div className={`text-sm p-2 rounded ${
                                isCorrect ? 'bg-green-100' : 'bg-red-100'
                              }`}>
                                <span className="font-medium">Your answer: </span>
                                {question.options[userAnswerIndex]}
                              </div>
                              
                              {!isCorrect && (
                                <div className="text-sm p-2 bg-green-100 rounded">
                                  <span className="font-medium">Correct answer: </span>
                                  {question.options[question.correct]}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Next Steps */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="font-medium mb-2">What's Next?</h3>
              <p className="text-muted-foreground mb-4">
                {isPassed 
                  ? "Ready to move forward! Continue with the next module to build on your knowledge."
                  : "Take some time to review the lesson materials, then come back and try the quiz again."
                }
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline">
                  Review Lesson
                </Button>
                {isPassed && (
                  <Button onClick={onContinue}>
                    Next Module
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}