import { create } from 'zustand';
import { persist, StateStorage, createJSONStorage } from 'zustand/middleware';
import * as idb from 'idb-keyval';

// Custom storage engine for Zustand using IndexedDB
const idbStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await idb.get(name)) || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await idb.set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await idb.del(name);
  },
};

export type Term = {
  id: string;
  name: string; // e.g., "Fall 2026", "Semester 4"
  startDate: string;
  endDate: string;
  isActive: boolean;
};

export type Course = {
  id: string;
  termId: string;
  code: string; // e.g., "CS301"
  name: string; // e.g., "Data Structures"
  credits: number;
  color?: string; // Optional brand color for the course
};

export type ClassSession = {
  id: string;
  courseId: string;
  title: string; // e.g., "Lecture 4", "Lab 2"
  type: 'lecture' | 'lab' | 'tutorial';
  startTime: string; // ISO string
  endTime: string; // ISO string
  location: string;
  isAttended?: boolean; // For attendance tracking
};

export type Note = {
  id: string;
  title: string;
  content: string;
  courseId: string;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  aiSummary?: string;
};

export type GraphLink = {
  id: string;
  sourceId: string; // ID of note/course/session
  targetId: string; // ID of note/course/session
  type: 'prerequisite' | 'references' | 'belongs_to';
};

export type Flashcard = {
  id: string;
  noteId: string;
  question: string;
  answer: string;
  nextReviewDate: string; // ISO String
  interval: number; // days
  easeFactor: number;
  repetitions: number;
};

export type InterviewQuestion = {
  id: string;
  noteId: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  companies: string[];
  isSolved: boolean;
};

interface AcademicState {
  // Data Models
  terms: Record<string, Term>;
  courses: Record<string, Course>;
  sessions: Record<string, ClassSession>;
  notes: Record<string, Note>;
  links: Record<string, GraphLink>;
  flashcards: Record<string, Flashcard>;
  interviewQuestions: Record<string, InterviewQuestion>;
  
  // Actions
  addTerm: (term: Term) => void;
  addCourse: (course: Course) => void;
  addSession: (session: ClassSession) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  addLink: (link: GraphLink) => void;
  removeLink: (id: string) => void;
  markAttendance: (sessionId: string, attended: boolean) => void;
  
  // Spaced Repetition Actions
  addFlashcard: (card: Flashcard) => void;
  reviewFlashcard: (id: string, grade: number) => void; // SM-2 algorithm: grade 0-5
  autoGenerateAICards: (noteId: string) => void;

  // Career / Interview Actions
  solveInterviewQuestion: (id: string, isSolved: boolean) => void;
  
  // App State
  activeTermId: string | null;
  setActiveTerm: (termId: string) => void;
}

const mockTerms: Record<string, Term> = {
  "sem4": {
    id: "sem4",
    name: "Semester 4",
    startDate: "2026-01-05",
    endDate: "2026-06-15",
    isActive: true
  }
};

const mockCourses: Record<string, Course> = {
  "cs301": { id: "cs301", termId: "sem4", code: "CS301", name: "Data Structures & Algorithms", credits: 4, color: "#4F46E5" },
  "cs302": { id: "cs302", termId: "sem4", code: "CS302", name: "Computer Networks", credits: 3, color: "#10B981" },
  "cs303": { id: "cs303", termId: "sem4", code: "CS303", name: "Operating Systems", credits: 4, color: "#F59E0B" }
};

const mockNotes: Record<string, Note> = {
  "note1": {
    id: "note1",
    courseId: "cs301",
    title: "Binary Search Trees (BST)",
    content: "## Overview\n\nA Binary Search Tree is a node-based binary tree data structure which has the following properties:\n- The left subtree of a node contains only nodes with keys lesser than the node's key.\n- The right subtree of a node contains only nodes with keys greater than the node's key.\n- The left and right subtree each must also be a binary search tree.\n\n## Time Complexity\n- Search: O(log n) average, O(n) worst case\n- Insertion: O(log n) average, O(n) worst case\n- Deletion: O(log n) average, O(n) worst case",
    createdAt: "2026-07-10T10:00:00Z",
    updatedAt: "2026-07-10T10:00:00Z",
    tags: ["trees", "bst", "algorithms"],
    aiSummary: "Foundational hierarchical structure prioritizing left-lesser/right-greater search logic. Operates in logarithmic time under average conditions, degrading to linear time when unbalanced."
  },
  "note2": {
    id: "note2",
    courseId: "cs301",
    title: "Red-Black Trees",
    content: "## Introduction\n\nA Red-Black Tree is a self-balancing binary search tree. Each node stores an extra bit representing color (RED or BLACK) to ensure the tree remains approximately balanced during insertions and deletions.\n\n## Properties\n1. Every node is either red or black.\n2. The root is black.\n3. Every leaf (NIL) is black.\n4. If a node is red, both its children are black.\n5. For each node, all simple paths from the node to descendant leaves contain the same number of black nodes.",
    createdAt: "2026-07-12T14:30:00Z",
    updatedAt: "2026-07-12T14:30:00Z",
    tags: ["trees", "self-balancing", "advanced"],
    aiSummary: "Self-balancing binary tree utilizing color indicators (Red/Black) to bound maximum height. Guarantees logarithmic search, insert, and delete actions by limiting tree skew."
  },
  "note3": {
    id: "note3",
    courseId: "cs302",
    title: "TCP vs UDP Protocols",
    content: "## Core Differences\n\n- **TCP (Transmission Control Protocol)**: Connection-oriented, reliable, guarantees delivery and order of packets. Flow control and congestion control included. Slow but safe.\n- **UDP (User Datagram Protocol)**: Connectionless, unreliable, no guarantee of delivery or ordering. Lightweight and fast. Best for real-time video/gaming.",
    createdAt: "2026-07-14T09:15:00Z",
    updatedAt: "2026-07-14T09:15:00Z",
    tags: ["transport-layer", "protocols", "tcp", "udp"],
    aiSummary: "Contrasts reliable connection-oriented transport (TCP) with fast connectionless datagram streams (UDP) for packet transfers."
  }
};

const mockLinks: Record<string, GraphLink> = {
  "link1": { id: "link1", sourceId: "note2", targetId: "note1", type: "prerequisite" },
  "link2": { id: "link2", sourceId: "note1", targetId: "cs301", type: "belongs_to" },
  "link3": { id: "link3", sourceId: "note2", targetId: "cs301", type: "belongs_to" },
  "link4": { id: "link4", sourceId: "note3", targetId: "cs302", type: "belongs_to" }
};

const mockFlashcards: Record<string, Flashcard> = {
  "card1": {
    id: "card1",
    noteId: "note1",
    question: "What is the average time complexity of searching a Binary Search Tree (BST)?",
    answer: "O(log n) where n is the number of nodes in the tree.",
    nextReviewDate: new Date().toISOString(), // Due today
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0
  },
  "card2": {
    id: "card2",
    noteId: "note2",
    question: "What are the 5 core properties of a Red-Black Tree?",
    answer: "1. Nodes are RED/BLACK. 2. Root is BLACK. 3. Leaves (NIL) are BLACK. 4. Red nodes must have black children. 5. Same black height from any node to descendant leaves.",
    nextReviewDate: new Date().toISOString(), // Due today
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0
  },
  "card3": {
    id: "card3",
    noteId: "note3",
    question: "Explain why UDP is preferred for online multiplayer gaming.",
    answer: "UDP is connectionless and has no congestion or flow control overhead, providing lower latency and preventing queue blocking.",
    nextReviewDate: new Date(Date.now() + 24*60*60*1000).toISOString(), // Due tomorrow
    interval: 2,
    easeFactor: 2.6,
    repetitions: 1
  }
};

const mockInterviewQuestions: Record<string, InterviewQuestion> = {
  "q1": {
    id: "q1",
    noteId: "note1",
    question: "Check if a Binary Tree is a BST or not",
    answer: "Run an in-order traversal and verify if the values are strictly increasing, or recursively restrict the range of allowed keys [min, max] for each node.",
    difficulty: "medium",
    companies: ["Google", "Amazon", "Microsoft"],
    isSolved: false
  },
  "q2": {
    id: "q2",
    noteId: "note1",
    question: "Lowest Common Ancestor in a BST",
    answer: "Start at the root. If both keys are smaller than root, go left. If both are larger, go right. Otherwise, the current root is the LCA.",
    difficulty: "easy",
    companies: ["Facebook", "LinkedIn"],
    isSolved: false
  },
  "q3": {
    id: "q3",
    noteId: "note3",
    question: "Implement a connectionless file transfer server protocol",
    answer: "Typically involves structuring UDP sockets with custom sequence numbers, slide windows, and ACK configurations to guarantee transfer accuracy over UDP.",
    difficulty: "hard",
    companies: ["Netflix", "Cloudflare"],
    isSolved: false
  }
};

export const useAcademicStore = create<AcademicState>()(
  persist(
    (set, get) => ({
      terms: mockTerms,
      courses: mockCourses,
      sessions: {},
      notes: mockNotes,
      links: mockLinks,
      flashcards: mockFlashcards,
      interviewQuestions: mockInterviewQuestions,
      activeTermId: "sem4",

      addTerm: (term) =>
        set((state) => ({ terms: { ...state.terms, [term.id]: term } })),
      
      addCourse: (course) =>
        set((state) => ({ courses: { ...state.courses, [course.id]: course } })),
      
      addSession: (session) =>
        set((state) => ({ sessions: { ...state.sessions, [session.id]: session } })),
        
      addNote: (note) =>
        set((state) => ({ notes: { ...state.notes, [note.id]: note } })),

      updateNote: (id, updates) =>
        set((state) => {
          const note = state.notes[id];
          if (!note) return state;
          
          // Trigger asynchronous AI synthesis side-effect in background simulation
          setTimeout(() => {
            get().autoGenerateAICards(id);
          }, 2000);

          return {
            notes: {
              ...state.notes,
              [id]: { ...note, ...updates, updatedAt: new Date().toISOString() },
            },
          };
        }),

      addLink: (link) =>
        set((state) => ({ links: { ...state.links, [link.id]: link } })),

      removeLink: (id) =>
        set((state) => {
          const newLinks = { ...state.links };
          delete newLinks[id];
          return { links: newLinks };
        }),
        
      markAttendance: (sessionId, attended) =>
        set((state) => {
          const session = state.sessions[sessionId];
          if (!session) return state;
          return {
            sessions: {
              ...state.sessions,
              [sessionId]: { ...session, isAttended: attended },
            },
          };
        }),

      addFlashcard: (card) =>
        set((state) => ({
          flashcards: { ...state.flashcards, [card.id]: card },
        })),

      reviewFlashcard: (id, grade) =>
        set((state) => {
          const card = state.flashcards[id];
          if (!card) return state;

          let repetitions = card.repetitions;
          let interval = card.interval;
          let easeFactor = card.easeFactor;

          if (grade >= 3) {
            if (repetitions === 0) {
              interval = 1;
            } else if (repetitions === 1) {
              interval = 6;
            } else {
              interval = Math.ceil(interval * easeFactor);
            }
            repetitions += 1;
          } else {
            repetitions = 0;
            interval = 1;
          }

          easeFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
          if (easeFactor < 1.3) {
            easeFactor = 1.3;
          }

          const nextReviewDate = new Date(
            Date.now() + interval * 24 * 60 * 60 * 1000
          ).toISOString();

          return {
            flashcards: {
              ...state.flashcards,
              [id]: {
                ...card,
                repetitions,
                interval,
                easeFactor,
                nextReviewDate,
              },
            },
          };
        }),

      autoGenerateAICards: (noteId) => {
        const state = get();
        const note = state.notes[noteId];
        if (!note || !note.content) return;

        // Simple local NLP heuristic simulation
        const lines = note.content.split("\n");
        const headings = lines.filter((l) => l.startsWith("## "));
        const newCards: Record<string, Flashcard> = {};

        // Generate AI Summary
        let aiSummary = note.aiSummary || "";
        if (headings.length > 0) {
          const mainConcept = headings[0].replace("## ", "").trim();
          aiSummary = `Interconnected analysis of ${mainConcept} focusing on core system principles, structural invariants, and operational trade-offs.`;
        }

        // Generate dynamic mock cards based on headings
        headings.forEach((heading, idx) => {
          const topic = heading.replace("## ", "").trim();
          const cardId = `ai-card-${noteId}-${idx}`;
          
          // Only add if not already exists to prevent duplicate spam
          if (!state.flashcards[cardId]) {
            newCards[cardId] = {
              id: cardId,
              noteId,
              question: `AI Drill: What is the core definition or objective of '${topic}' in the context of ${note.title}?`,
              answer: `Based on your note: '${topic}' describes key sub-features or properties relevant to this concept. Review the details in the syllabus tree for maximum recall.`,
              nextReviewDate: new Date().toISOString(),
              interval: 1,
              easeFactor: 2.5,
              repetitions: 0,
            };
          }
        });

        if (Object.keys(newCards).length > 0 || aiSummary !== note.aiSummary) {
          set((state) => ({
            notes: {
              ...state.notes,
              [noteId]: { ...note, aiSummary },
            },
            flashcards: {
              ...state.flashcards,
              ...newCards,
            },
          }));
        }
      },

      solveInterviewQuestion: (id, isSolved) =>
        set((state) => {
          const question = state.interviewQuestions[id];
          if (!question) return state;
          return {
            interviewQuestions: {
              ...state.interviewQuestions,
              [id]: { ...question, isSolved },
            },
          };
        }),

      setActiveTerm: (termId) => set({ activeTermId: termId }),
    }),
    {
      name: 'academic-local-storage', // key in indexedDB
      storage: createJSONStorage(() => idbStorage),
      partialize: (state) => ({
        terms: state.terms,
        courses: state.courses,
        sessions: state.sessions,
        notes: state.notes,
        links: state.links,
        flashcards: state.flashcards,
        interviewQuestions: state.interviewQuestions,
        activeTermId: state.activeTermId,
      }),
    }
  )
);
