"use client";

import React from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  MarkerType,
  Handle,
  Position,
  Background
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { CheckCircle, Circle, Lock } from "lucide-react";
import { missions, missionEdges } from '@/lib/curriculum/missions';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 210;
const nodeHeight = 68;

const getLayoutedElements = (nodes: any, edges: any) => {
  dagreGraph.setGraph({ rankdir: 'TB', nodesep: 24, ranksep: 48 });
  nodes.forEach((node: any) => dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight }));
  edges.forEach((edge: any) => dagreGraph.setEdge(edge.source, edge.target));
  dagre.layout(dagreGraph);
  return {
    nodes: nodes.map((node: any) => {
      const pos = dagreGraph.node(node.id);
      return { ...node, position: { x: pos.x - nodeWidth / 2, y: pos.y - nodeHeight / 2 } };
    }),
    edges,
  };
};

const difficultyColor: Record<string, string> = {
  NOVICE: '#6b7280',
  APPRENTICE: '#22c55e',
  JOURNEYMAN: '#3b82f6',
  ENGINEER: '#8b5cf6',
  SPECIALIST: '#f59e0b',
  ARCHITECT: '#ef4444',
  MASTER: '#f97316',
};

const MissionNode = ({ data }: any) => {
  const dColor = difficultyColor[data.difficulty] ?? '#6b7280';
  return (
    <div className={`w-[190px] p-2.5 rounded-md border transition-all cursor-pointer ${
      data.status === 'completed' ? 'bg-success/10 border-success/40' :
      data.status === 'in-progress' ? 'bg-accent/10 border-accent/50 shadow-[0_0_12px_rgba(59,130,246,0.25)]' :
      'bg-[#0a0c0f] border-[#27272a] opacity-40'
    } ${data.isSelected ? 'ring-2 ring-white/60 scale-105 !opacity-100' : ''}`}>
      <Handle type="target" position={Position.Top} className="!opacity-0 !w-1 !h-1" />
      <div className="flex items-start gap-2">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border mt-0.5 ${
          data.status === 'completed' ? 'bg-success/20 border-success text-success' :
          data.status === 'in-progress' ? 'bg-accent/20 border-accent text-accent' :
          'bg-[#0f1115] border-muted/30 text-muted/50'
        }`}>
          {data.status === 'completed' ? <CheckCircle size={10} /> :
           data.status === 'in-progress' ? <Circle size={10} fill="currentColor" /> :
           <Lock size={10} />}
        </div>
        <div className="min-w-0">
          <h3 className="text-[10px] font-bold text-foreground leading-tight truncate">{data.label}</h3>
          <p className="text-[8px] text-muted leading-tight truncate mt-0.5">{data.phase}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[7px] font-bold px-1 py-0.5 rounded" style={{ color: dColor, background: `${dColor}20`, border: `1px solid ${dColor}40` }}>
              {data.difficulty}
            </span>
            <span className="text-[7px] text-muted font-mono">{data.xpReward} XP</span>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!opacity-0 !w-1 !h-1" />
    </div>
  );
};

const nodeTypes = { mission: MissionNode };

interface SkillTreeProps {
  completedNodes?: string[];
  activeNodeId?: string;
  onNodeSelect?: (id: string) => void;
}

export function SkillTree({ completedNodes = [], activeNodeId, onNodeSelect }: SkillTreeProps) {
  const buildRawNodes = () => Object.values(missions).map(m => {
    let status = 'locked';
    if (completedNodes.includes(m.id)) {
      status = 'completed';
    } else {
      const prereqs = missionEdges.filter(e => e.target === m.id).map(e => e.source);
      if (prereqs.length === 0 || prereqs.every(p => completedNodes.includes(p))) {
        status = 'in-progress';
      }
    }
    return {
      id: m.id,
      type: 'mission',
      data: { label: m.title, phase: m.phase, difficulty: m.difficulty, xpReward: m.xpReward, status, isSelected: m.id === activeNodeId },
      position: { x: 0, y: 0 },
    };
  });

  const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(buildRawNodes(), missionEdges);

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, , onEdgesChange] = useEdgesState(layoutedEdges);

  React.useEffect(() => {
    setNodes(getLayoutedElements(buildRawNodes(), missionEdges).nodes);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedNodes.join(','), activeNodeId]);

  const onNodeClick = React.useCallback((_: React.MouseEvent, node: any) => {
    onNodeSelect?.(node.id);
  }, [onNodeSelect]);

  return (
    <div className="w-full h-full relative bg-[#08090c]">
      <div className="absolute top-3 left-4 z-10 pointer-events-none">
        <h2 className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted/60">Mission Map</h2>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        defaultEdgeOptions={{
          type: 'smoothstep',
          style: { stroke: '#3f3f46', strokeWidth: 1.5 },
          animated: false,
          markerEnd: { type: MarkerType.ArrowClosed, color: '#3f3f46' }
        }}
        minZoom={0.4}
        maxZoom={1.6}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={14} size={0.5} color="#1c1c1e" />
      </ReactFlow>
    </div>
  );
}
