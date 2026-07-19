"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Brain, FileText, Plus, ChevronRight, BookOpen, Network } from "lucide-react";
import { cn } from "@/core/lib/utils";

type Course = { id: string; name: string; code: string | null; color: string | null };
type Note = { id: string; courseId: string; title: string };
type LinkType = { id: string; sourceId: string; targetId: string };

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

export function KnowledgeGraphClient({ coursesList, notesList, linksList }: { coursesList: Course[], notesList: Note[], linksList: LinkType[] }) {
  const router = useRouter();
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const width = 600;
  const height = 400;

  const [nodes, setNodes] = useState<VisualNode[]>([]);
  const [edges, setEdges] = useState<VisualEdge[]>([]);

  useEffect(() => {
    const visualNodes: VisualNode[] = [];
    const visualEdges: VisualEdge[] = [];

    coursesList.forEach((course, index) => {
      const angle = (index / Math.max(coursesList.length, 1)) * Math.PI * 2;
      const x = width / 2 + Math.cos(angle) * 120;
      const y = height / 2 + Math.sin(angle) * 100;
      
      visualNodes.push({
        id: course.id,
        label: course.code ?? course.name,
        type: "course",
        color: course.color || "#4F46E5",
        x, y, size: 24,
      });
    });

    notesList.forEach((note, index) => {
      const courseNode = visualNodes.find(n => n.id === note.courseId);
      if (courseNode) {
        const angle = (index * 1.5) + (Math.random() * 0.5);
        const distance = 60 + Math.random() * 20;
        const x = courseNode.x + Math.cos(angle) * distance;
        const y = courseNode.y + Math.sin(angle) * distance;
        const parentCourse = coursesList.find(c => c.id === note.courseId);

        visualNodes.push({
          id: note.id,
          label: note.title,
          type: "note",
          color: parentCourse?.color || "#9CA3AF",
          x, y, size: 16,
        });

        visualEdges.push({
          id: `${note.id}-${note.courseId}`,
          source: note.id,
          target: note.courseId,
        });
      }
    });

    linksList.forEach(link => {
      if (visualNodes.some(n => n.id === link.sourceId) && visualNodes.some(n => n.id === link.targetId)) {
        visualEdges.push({ id: link.id, source: link.sourceId, target: link.targetId });
      }
    });

    setNodes(visualNodes);
    setEdges(visualEdges);
  }, [coursesList, notesList, linksList]);

  return (
    <div className="max-w-7xl mx-auto px-8 pt-20 pb-24">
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
        <Link
          href="/dashboard/notes"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all outline-none"
        >
          <Plus className="w-4 h-4" />
          Create Note
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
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
                        <div className="font-semibold text-sm text-foreground">{course.name}</div>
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
                            href={`/dashboard/knowledge/${note.id}`}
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

        <div className="lg:col-span-7 bg-card border border-white/5 rounded-2xl p-6 flex flex-col h-[520px]">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" />
            Concept Map
          </h2>
          <p className="text-xs text-muted-foreground mb-6">
            Click nodes to explore connections and details.
          </p>

          <div className="flex-1 border border-white/5 rounded-xl bg-background/50 overflow-hidden relative">
            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="cursor-crosshair">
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

              {nodes.map((node) => (
                <g 
                  key={node.id} 
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer group"
                  onClick={() => {
                    if (node.type === "note") {
                      router.push(`/dashboard/knowledge/${node.id}`);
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
