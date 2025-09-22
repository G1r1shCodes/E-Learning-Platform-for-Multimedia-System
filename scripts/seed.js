// scripts/seed.js
// Run this script once to populate your Firestore database with course data
// Usage: node scripts/seed.js

import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, addDoc } from "firebase/firestore";

// TODO: Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Course data structure
const courseData = {
  id: "multimedia-systems-course",
  title: "The Complete Guide to Multimedia Systems",
  description: "Master the fundamentals of multimedia technology, from audio and video production to interactive media and web integration",
  instructor: "Dr. Sarah Johnson",
  duration: "15 hours",
  level: "Beginner to Intermediate",
  rating: 4.8,
  studentsEnrolled: 2847,
  price: 99.99,
  thumbnail: "https://images.unsplash.com/photo-1726462987391-fbb6991a8248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWx0aW1lZGlhJTIwdGVjaG5vbG9neSUyMGNvbXB1dGVyfGVufDF8fHx8MTc1ODEyOTY3NXww&ixlib=rb-4.1.0&q=80&w=1080",
  createdAt: new Date(),
  modules: [
    {
      id: "module-1",
      title: "Introduction to Multimedia",
      description: "Fundamentals of multimedia systems and digital media",
      duration: "2 hours",
      order: 1,
      lessons: [
        {
          id: "lesson-1-1",
          title: "What is Multimedia?",
          description: "Understanding the basics of multimedia technology",
          duration: "15 minutes",
          order: 1,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Sample video
          slides: [
            {
              title: "Defining Multimedia",
              content: "Multimedia combines multiple forms of media content such as text, audio, images, animations, video and interactive content."
            },
            {
              title: "Applications of Multimedia",
              content: "Entertainment, Education, Marketing, Communication, Virtual Reality, Gaming"
            }
          ],
          quiz: {
            questions: [
              {
                id: 1,
                question: "What is multimedia?",
                options: [
                  "Only video content",
                  "Combination of multiple media types",
                  "Only audio content",
                  "Only text content"
                ],
                correctAnswer: 1,
                explanation: "Multimedia is the combination of multiple forms of content such as text, audio, images, animations, and video."
              },
              {
                id: 2,
                question: "Which of these is NOT typically considered a multimedia element?",
                options: [
                  "Video",
                  "Audio",
                  "Source Code",
                  "Images"
                ],
                correctAnswer: 2,
                explanation: "While source code might be displayed in multimedia presentations, it's not typically considered a core multimedia element."
              }
            ]
          }
        },
        {
          id: "lesson-1-2",
          title: "Digital Media Fundamentals",
          description: "Understanding digital formats and compression",
          duration: "20 minutes",
          order: 2,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
          quiz: {
            questions: [
              {
                id: 1,
                question: "What is the primary purpose of compression in digital media?",
                options: [
                  "To increase quality",
                  "To reduce file size",
                  "To add effects",
                  "To change format"
                ],
                correctAnswer: 1,
                explanation: "Compression reduces file size to make storage and transmission more efficient."
              }
            ]
          }
        },
        {
          id: "lesson-1-3",
          title: "Multimedia Systems Architecture",
          description: "How multimedia systems are structured",
          duration: "25 minutes",
          order: 3,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        },
        {
          id: "lesson-1-4",
          title: "Industry Standards and Formats",
          description: "Common multimedia standards and file formats",
          duration: "18 minutes",
          order: 4,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        }
      ]
    },
    {
      id: "module-2",
      title: "Audio Production",
      description: "Recording, editing, and mastering digital audio",
      duration: "3 hours",
      order: 2,
      lessons: [
        {
          id: "lesson-2-1",
          title: "Audio Basics and Acoustics",
          description: "Understanding sound waves and acoustic principles",
          duration: "22 minutes",
          order: 1,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
          quiz: {
            questions: [
              {
                id: 1,
                question: "What is frequency in audio?",
                options: [
                  "The volume of sound",
                  "The number of sound waves per second",
                  "The length of audio",
                  "The quality of recording"
                ],
                correctAnswer: 1,
                explanation: "Frequency is measured in Hz and represents the number of sound wave cycles per second."
              }
            ]
          }
        },
        {
          id: "lesson-2-2",
          title: "Digital Audio Recording",
          description: "Techniques for capturing high-quality digital audio",
          duration: "28 minutes",
          order: 2,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        },
        {
          id: "lesson-2-3",
          title: "Audio Editing Techniques",
          description: "Professional audio editing and post-production",
          duration: "35 minutes",
          order: 3,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
        },
        {
          id: "lesson-2-4",
          title: "Audio Effects and Processing",
          description: "Applying effects and filters to enhance audio",
          duration: "25 minutes",
          order: 4,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
        },
        {
          id: "lesson-2-5",
          title: "Audio Compression and Formats",
          description: "Understanding different audio formats and compression",
          duration: "20 minutes",
          order: 5,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"
        },
        {
          id: "lesson-2-6",
          title: "Mastering and Final Output",
          description: "Professional mastering techniques for final audio output",
          duration: "30 minutes",
          order: 6,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
        }
      ]
    },
    {
      id: "module-3",
      title: "Video Production",
      description: "Video capture, editing, and compression techniques",
      duration: "4 hours",
      order: 3,
      lessons: [
        {
          id: "lesson-3-1",
          title: "Video Fundamentals",
          description: "Understanding video formats, resolution, and frame rates",
          duration: "25 minutes",
          order: 1,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4"
        },
        {
          id: "lesson-3-2",
          title: "Camera Techniques",
          description: "Professional video recording techniques",
          duration: "30 minutes",
          order: 2,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
        },
        {
          id: "lesson-3-3",
          title: "Lighting for Video",
          description: "Professional lighting setups and techniques",
          duration: "22 minutes",
          order: 3,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4"
        },
        {
          id: "lesson-3-4",
          title: "Video Editing Basics",
          description: "Introduction to video editing software and techniques",
          duration: "35 minutes",
          order: 4,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        },
        {
          id: "lesson-3-5",
          title: "Advanced Editing Techniques",
          description: "Color correction, transitions, and effects",
          duration: "40 minutes",
          order: 5,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
        },
        {
          id: "lesson-3-6",
          title: "Motion Graphics",
          description: "Creating animated graphics and titles",
          duration: "32 minutes",
          order: 6,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        },
        {
          id: "lesson-3-7",
          title: "Video Compression",
          description: "Optimizing videos for different platforms and uses",
          duration: "28 minutes",
          order: 7,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        },
        {
          id: "lesson-3-8",
          title: "Export and Distribution",
          description: "Final output and distribution strategies",
          duration: "20 minutes",
          order: 8,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
        }
      ]
    },
    {
      id: "module-4",
      title: "Interactive Media",
      description: "Creating engaging interactive multimedia experiences",
      duration: "2.5 hours",
      order: 4,
      lessons: [
        {
          id: "lesson-4-1",
          title: "Introduction to Interactivity",
          description: "Principles of interactive design",
          duration: "20 minutes",
          order: 1,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        },
        {
          id: "lesson-4-2",
          title: "User Interface Design",
          description: "Designing intuitive multimedia interfaces",
          duration: "35 minutes",
          order: 2,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
        },
        {
          id: "lesson-4-3",
          title: "Animation and Transitions",
          description: "Creating smooth animations and transitions",
          duration: "30 minutes",
          order: 3,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
        },
        {
          id: "lesson-4-4",
          title: "User Experience in Multimedia",
          description: "Optimizing user experience in interactive media",
          duration: "25 minutes",
          order: 4,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"
        },
        {
          id: "lesson-4-5",
          title: "Interactive Prototyping",
          description: "Tools and techniques for prototyping interactive experiences",
          duration: "40 minutes",
          order: 5,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
        }
      ]
    },
    {
      id: "module-5",
      title: "Web Multimedia",
      description: "Multimedia integration for web applications",
      duration: "3.5 hours",
      order: 5,
      lessons: [
        {
          id: "lesson-5-1",
          title: "Web Multimedia Standards",
          description: "HTML5, CSS3, and JavaScript for multimedia",
          duration: "25 minutes",
          order: 1,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4"
        },
        {
          id: "lesson-5-2",
          title: "Responsive Multimedia Design",
          description: "Creating multimedia that works across devices",
          duration: "35 minutes",
          order: 2,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
        },
        {
          id: "lesson-5-3",
          title: "Video Streaming Technologies",
          description: "Implementing video streaming in web applications",
          duration: "30 minutes",
          order: 3,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4"
        },
        {
          id: "lesson-5-4",
          title: "Web Audio APIs",
          description: "Working with audio in web browsers",
          duration: "28 minutes",
          order: 4,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        },
        {
          id: "lesson-5-5",
          title: "Performance Optimization",
          description: "Optimizing multimedia performance for web",
          duration: "32 minutes",
          order: 5,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
        },
        {
          id: "lesson-5-6",
          title: "Progressive Web Apps",
          description: "Building multimedia-rich PWAs",
          duration: "40 minutes",
          order: 6,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        },
        {
          id: "lesson-5-7",
          title: "Deployment and CDN",
          description: "Deploying and distributing multimedia content",
          duration: "30 minutes",
          order: 7,
          type: "video",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
        }
      ]
    }
  ]
};

// Function to seed the database
async function seedDatabase() {
  try {
    console.log("Starting database seeding...");
    
    // Create the main course document
    const courseRef = doc(db, "courses", courseData.id);
    
    // Separate modules from course data for the main document
    const { modules, ...courseInfo } = courseData;
    
    await setDoc(courseRef, {
      ...courseInfo,
      moduleCount: modules.length,
      totalLessons: modules.reduce((total, module) => total + module.lessons.length, 0)
    });
    
    console.log("Course document created");
    
    // Create module documents and lessons subcollections
    for (const module of modules) {
      const moduleRef = doc(db, "courses", courseData.id, "modules", module.id);
      
      // Separate lessons from module data
      const { lessons, ...moduleInfo } = module;
      
      await setDoc(moduleRef, {
        ...moduleInfo,
        lessonCount: lessons.length
      });
      
      console.log(`Module ${module.title} created`);
      
      // Create lesson documents
      for (const lesson of lessons) {
        const lessonRef = doc(db, "courses", courseData.id, "modules", module.id, "lessons", lesson.id);
        await setDoc(lessonRef, lesson);
      }
      
      console.log(`${lessons.length} lessons created for ${module.title}`);
    }
    
    console.log("✅ Database seeding completed successfully!");
    console.log(`Created 1 course, ${modules.length} modules, and ${modules.reduce((total, module) => total + module.lessons.length, 0)} lessons`);
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
}

// Run the seeding function
seedDatabase();