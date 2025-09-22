import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { ChevronRight, Clock, HelpCircle } from "lucide-react";

interface QuizAnswer {
  questionId: number;
  answer: string;
}

interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: QuizAnswer[];
}

interface QuizInterfaceProps {
  onComplete: (result: QuizResult) => void;
}

export function QuizInterface({ onComplete }: QuizInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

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

  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer) {
      setAnswers(prev => ({ ...prev, [currentQuestion]: selectedAnswer }));
      
      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer('');
      } else {
        // Quiz completed - calculate score
        const finalAnswers: QuizAnswer[] = [];
        let correctCount = 0;

        questions.forEach((question, index) => {
          const userAnswer = index === currentQuestion ? selectedAnswer : answers[index];
          finalAnswers.push({
            questionId: question.id,
            answer: userAnswer
          });

          if (parseInt(userAnswer) === question.correct) {
            correctCount++;
          }
        });

        const result: QuizResult = {
          score: Math.round((correctCount / totalQuestions) * 100),
          totalQuestions,
          answers: finalAnswers
        };

        onComplete(result);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedAnswer(answers[currentQuestion - 1] || '');
    }
  };

  const canProceed = selectedAnswer !== '';
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HelpCircle className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">Quiz Time</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">
              <Clock className="h-3 w-3 mr-1" />
              No time limit
            </Badge>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8 max-w-3xl">
        {/* Quiz Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-medium">Introduction to Multimedia - Quiz</h1>
            <Badge variant="outline">
              Question {currentQuestion + 1} of {totalQuestions}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl leading-relaxed">
              {questions[currentQuestion].question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                    <Label 
                      htmlFor={`option-${index}`} 
                      className="text-base leading-relaxed cursor-pointer flex-1"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <HelpCircle className="h-4 w-4" />
            <span>Select an answer to continue</span>
          </div>
          
          <Button 
            onClick={handleNext}
            disabled={!canProceed}
            className="min-w-[120px]"
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next'}
            {!isLastQuestion && <ChevronRight className="h-4 w-4 ml-2" />}
          </Button>
        </div>

        {/* Quiz Instructions */}
        <Card className="mt-8 bg-muted/30">
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">
              <h4 className="font-medium text-foreground mb-2">Quiz Instructions:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>Select the best answer for each question</li>
                <li>You can navigate back to previous questions</li>
                <li>There's no time limit - take your time to think</li>
                <li>You need 70% or higher to pass this quiz</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}