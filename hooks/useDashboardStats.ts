
import { useState, useEffect } from 'react';
import { Task } from '../types';

export const useDashboardStats = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState({
    cashFlow: '€84.200,00',
    b2bPursuits: '45',
    pipelineVelocity: '24',
    globalReach: '42',
    hunterFunnel: [
      { name: 'Identified', value: 124, color: '#3f3f46' },
      { name: 'Qualified', value: 82, color: '#52525b' },
      { name: 'Contacted', value: 45, color: '#71717a' },
      { name: 'Replied', value: 12, color: '#f4f4f5' },
    ],
    nurturePerformance: [
      { name: '1st Contact', rate: 4.2 },
      { name: '3rd Follow-up', rate: 18.5 },
    ],
    contentHoursSaved: '142h',
    translationVelocity: '+24% YoY',
    revenueGrowth: '+12.5%',
    // Added missing fields for Insights component
    timeSaved: '142h',
    moneySaved: '€12.400,00',
    automatedActions: '842'
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      // Fix: IDs converted to strings to match Task interface
      setTasks([
        { id: '101', type: 'Prospect', client: 'Grape Distribution UK', status: 'Nurturing', date: '2023-10-24', priority: 'High', description: 'B2B Sequence: Level 3 Persistence active.' },
        { id: '102', type: 'Order', client: 'Vinum Nordic', status: 'Pending', date: '2023-10-23', priority: 'Medium', amount: '€12.400,00', description: 'Awaiting shipping slot confirmation for Stockholm.' },
        { id: '103', type: 'System', client: 'Hunter-Engine-Beta', status: 'Optimal', date: '2023-10-24', priority: 'Low', description: 'Scanned 1,200 entities in Germany. Found 12 high-intent leads.' },
        { id: '104', type: 'Doc', client: 'French Tech Sheet', status: 'Auto-Gen', date: '2023-10-22', priority: 'Medium', description: 'AI translated and formatted technical wine spec for Paris market.' },
      ]);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return { isLoading, tasks, setTasks, stats };
};
