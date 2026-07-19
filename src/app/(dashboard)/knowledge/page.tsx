"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAcademicStore, Note, Course } from "@/core/store/academic-store";
import { Brain, FileText, Plus, ChevronRight, BookOpen, Link as LinkIcon, Network } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/core/lib/utils";

// Helper for random positions on SVG
interface VisualNode {
  id: string;
  label: string;
  type: "course" | "note";
  color: string;
  x: number;
  y: number;
  size: number;
}

interface VisualEdge {
  id: string;
  source: string;
  target: string;
}

export default function KnowledgePage() {
  const router = useRouter();
  const { courses, notes, links, addNote, addLink } = useAcademicStore();
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  // Convert map to arrays
  const coursesList = Object.values(courses);
  const notesList = Object.values(notes);
  const linksList = Object.values(links);

  // SVG dimensions for Graph Visualizer
  const width = 600;
  const height = 400;

  const [nodes, setNodes] = useState<VisualNode[]>([]);
  const [edges, setEdges] = useState<VisualEdge[]>([]);

  // Generate visual layout for graph on load
  useEffect(() => {
    const visualNodes: VisualNode[] = [];
    const visualEdges: VisualEdge[] = [];

    // Position courses in a circle/triangle
    coursesList.forEach((course, index) => {
      const angle = (index / coursesList.length) * Math.PI * 2;
      const x = width / 2 + Math.cos(angle) * 120;
      const y = height / 2 + Math.sin(angle) * 100;
      
      visualNodes.push({
        id: course.id,
        label: course.code,
        type: "course",
        color: course.color || "#4F46E5",
        x,
        y,
        size: 24,
      });
    });

    // Cluster notes around their parent courses
    notesList.forEach((note, index) => {
      const courseNode = visualNodes.find(n => n.id === note.courseId);
      if (courseNode) {
        // Orbit around the parent course
        const angle = (index * 1.5) + (Math.random() * 0.5);
        const distance = 60 + Math.random() * 20;
        const x = courseNode.x + Math.cos(angle) * distance;
        const y = courseNode.y + Math.sin(angle) * distance;

        const parentCourse = courses[note.courseId];

        visualNodes.push({
          id: note.id,
          label: note.title,
          type: "note",
          color: parentCourse?.color || "#9CA3AF",
          x,
          y,
          size: 16,
        });

        // Add visual edge to parent course
        visualEdges.push({
          id: `${note.id}-${note.courseId}`,
          source: note.id,
          target: note.courseId,
        });
      }
    });

    // Add extra bi-directional links (prerequisites etc)
    linksList.forEach(link => {
      // Check if both nodes exist in our visual set
      if (visualNodes.some(n => n.id === link.sourceId) && visualNodes.some(n => n.id === link.targetId)) {
        visualEdges.push({
          id: link.id,
          source: link.sourceId,
          target: link.targetId,
        });
      }
    });

    setNodes(visualNodes);
    setEdges(visualEdges);
  }, [courses, notes, links]);

  // Create new fleeting note
  const handleCreateNote = () => {
    const defaultCourse = coursesList[0]?.id || "";
    const newNoteId = `note-${Date.now()}`;
    const newNote: Note = {
      id: newNoteId,
      courseId: defaultCourse,
      title: "Untitled Note",
      content: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: [],
    };
    addNote(newNote);
    
    // Add link to course
    if (defaultCourse) {
      addLink({
        id: `link-${Date.now()}`,
        sourceId: newNoteId,
        targetId: defaultCourse,
        type: "belongs_to"
      });
    }

    router.push(`/knowledge/${newNoteId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-8 pt-20 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary" />
            Knowledge Network
          </h1>
          <p className="text-muted-foreground mt-2">
            Interconnected concepts, notes, and academic progression.
          </p>
        </div>
        <button
          onClick={handleCreateNote}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all outline-none"
        >
          <Plus className="w-4 h-4" />
          Create Note
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Syllabus Tree (5 cols) */}
        <div className="lg:col-span-5 bg-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Syllabus Tree
          </h2>

          <div className="space-y-4">
            {coursesList.map((course) => {
              const courseNotes = notesList.filter(n => n.courseId === course.id);
              const isExpanded = selectedCourseId === course.id;

              return (
                <div key={course.id} className="border border-white/5 rounded-xl overflow-hidden bg-background/40">
                  <button
                    onClick={() => setSelectedCourseId(isExpanded ? null : course.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: course.color || "#4F46E5" }}
                      />
                      <div className="text-left">
                        <div className="font-semibold text-sm">{course.name}</div>
                        <div className="text-xs text-muted-foreground">{course.code} • {courseNotes.length} notes</div>
                      </div>
                    </div>
                    <ChevronRight 
                      className={cn("w-4 h-4 text-muted-foreground transition-transform", isExpanded && "rotate-95")} 
                    />
                  </button>

                  {isExpanded && (
                    <div className="border-t border-white/5 bg-background/20 p-2 space-y-1">
                      {courseNotes.length === 0 ? (
                        <div className="p-3 text-xs text-muted-foreground text-center">No notes in this subject.</div>
                      ) : (
                        courseNotes.map((note) => (
                          <Link
                            key={note.id}
                            href={`/knowledge/${note.id}`}
                            className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-white/5 transition-colors text-sm text-muted-foreground hover:text-foreground"
                          >
                            <FileText className="w-4 h-4 text-primary shrink-0" />
                            <span className="truncate">{note.title}</span>
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Visual Graph Map (7 cols) */}
        <div className="lg:col-span-7 bg-card border border-white/5 rounded-2xl p-6 flex flex-col h-[520px]">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" />
            Concept Map
          </h2>
          <p className="text-xs text-muted-foreground mb-6">
            Click nodes to explore connections and details. Drag nodes is disabled in preview.
          </p>

          <div className="flex-1 border border-white/5 rounded-xl bg-background/50 overflow-hidden relative">
            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="cursor-crosshair">
              {/* Draw Edges */}
              {edges.map((edge) => {
                const sourceNode = nodes.find(n => n.id === edge.source);
                const targetNode = nodes.find(n => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                return (
                  <line
                    key={edge.id}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="1.5"
                    strokeDasharray={edge.id.includes("link-") ? "4" : undefined}
                  />
                );
              })}

              {/* Draw Nodes */}
              {nodes.map((node) => (
                <g 
                  key={node.id} 
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer group"
                  onClick={() => {
                    if (node.type === "note") {
                      router.push(`/knowledge/${node.id}`);
                    } else {
                      setSelectedCourseId(node.id);
                    }
                  }}
                >
                  <circle
                    r={node.size}
                    fill={node.type === "course" ? "transparent" : node.color}
                    stroke={node.color}
                    strokeWidth="2"
                    className="transition-transform group-hover:scale-110"
                  />
                  {node.type === "course" && (
                    <circle r={4} fill={node.color} />
                  )}
                  <text
                    y={node.size + 15}
                    textAnchor="middle"
                    fill="#9CA3AF"
                    fontSize="10"
                    fontWeight="500"
                    className="pointer-events-none group-hover:fill-white transition-colors"
                  >
                    {node.label.length > 15 ? `${node.label.substring(0, 12)}...` : node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
