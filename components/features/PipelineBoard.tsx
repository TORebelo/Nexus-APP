
import React, { useState, useMemo } from 'react';
import { 
  DndContext, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects
} from '@dnd-kit/core';
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  MoreHorizontal, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  Tag, 
  TrendingUp, 
  ArrowRightLeft,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * SaaS CONFIGURATION (Industry Agnostic)
 */
const PIPELINE_STAGES = [
  { id: 'LEAD', color: 'border-zinc-700' },
  { id: 'QUALIFIED', color: 'border-blue-500/30' },
  { id: 'VALIDATION', color: 'border-amber-500/30' },
  { id: 'NEGOTIATION', color: 'border-purple-500/30' },
  { id: 'CLOSED', color: 'border-emerald-500/30' }
];

interface PipelineCard {
  id: string;
  name: string;
  value: string;
  daysInStage: number;
  tags: string[];
  type: 'CLIENT' | 'SUPPLIER';
  closed_at?: string | null;
}

const SortableCard: React.FC<{ card: PipelineCard, type: 'SALES' | 'PROCUREMENT' }> = ({ card, type }) => {
  const { t } = useLanguage();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className="group bg-zinc-950 border border-zinc-800 p-4 rounded-lg hover:border-zinc-600 transition-all cursor-grab active:cursor-grabbing mb-3 shadow-sm hover:shadow-xl"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="w-8 h-8 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-500">
          {card.name.substring(0, 2).toUpperCase()}
        </div>
        <button className="text-zinc-700 hover:text-zinc-400"><MoreHorizontal size={14} /></button>
      </div>
      
      <h4 className="text-sm font-bold text-zinc-100 mb-1 group-hover:text-white transition-colors">{card.name}</h4>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[10px] font-black text-emerald-500 font-mono tracking-tighter">
          {type === 'SALES' ? '+' : '-'}{card.value}
        </span>
        <div className="w-1 h-1 rounded-full bg-zinc-800" />
        <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest flex items-center gap-1">
          <Clock size={10} /> {card.daysInStage}d
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {card.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-zinc-900 text-zinc-500 border border-zinc-800 rounded-sm text-[8px] font-black uppercase tracking-widest">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const PipelineColumn: React.FC<{ stage: typeof PIPELINE_STAGES[0], cards: PipelineCard[], type: 'SALES' | 'PROCUREMENT' }> = ({ stage, cards, type }) => {
  const { t } = useLanguage();
  
  return (
    <div className="flex-1 flex flex-col min-w-[280px] h-full">
      <div className={`mb-4 px-2 flex justify-between items-center border-l-2 ${stage.color} pl-4`}>
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
            {t(`stage_${stage.id.toLowerCase()}` as any)}
          </h3>
          <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest mt-0.5">
            {cards.length} {cards.length === 1 ? 'Entity' : 'Entities'}
          </p>
        </div>
        {stage.id === 'LEAD' && (
           <div className="w-5 h-5 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 hover:text-zinc-200 cursor-pointer">
             <span className="text-xs font-bold">+</span>
           </div>
        )}
      </div>

      <div className="flex-1 bg-zinc-900/20 rounded-xl p-2 overflow-y-auto scrollbar-hide border border-zinc-800/30">
        <SortableContext 
          items={cards.map(c => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.length === 0 ? (
            <div className="h-24 flex items-center justify-center text-center px-4">
               <p className="text-[9px] font-black uppercase tracking-widest text-zinc-800 leading-relaxed">
                 {t('noDeals')}
               </p>
            </div>
          ) : (
            cards.map(card => (
              <SortableCard key={card.id} card={card} type={type} />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
};

const PipelineBoard: React.FC<{ hideHeader?: boolean }> = ({ hideHeader = false }) => {
  const { t } = useLanguage();
  const [view, setView] = useState<'SALES' | 'PROCUREMENT'>('SALES');
  
  // High-performance state mock
  const [allCards, setAllCards] = useState<Record<string, PipelineCard[]>>({
    LEAD: [
      { id: '1', name: 'Global Spirits Ltd', value: '12.4k', daysInStage: 2, tags: ['Import', 'UK'], type: 'CLIENT' },
      { id: '2', name: 'Napa Logistics', value: '45.0k', daysInStage: 5, tags: ['Freight'], type: 'SUPPLIER' },
    ],
    QUALIFIED: [
      { id: '3', name: 'Algarve Wine Shop', value: '2.5k', daysInStage: 12, tags: ['Retail'], type: 'CLIENT' },
    ],
    VALIDATION: [],
    NEGOTIATION: [
      { id: '4', name: 'Parisian Bistro Co', value: '18.2k', daysInStage: 4, tags: ['Hot'], type: 'CLIENT' },
    ],
    CLOSED: [
      { id: '5', name: 'Berlin Distribution', value: '84.0k', daysInStage: 24, tags: ['Wholesale'], type: 'CLIENT', closed_at: new Date().toISOString() },
      { id: '6', name: 'Old Account', value: '5.0k', daysInStage: 45, tags: ['Archive'], type: 'CLIENT', closed_at: '2023-01-01T10:00:00Z' },
    ]
  });

  // Hygiene filter: Only show CLOSED cards if closed < 30 days
  const filteredCards = useMemo(() => {
    const now = new Date();
    const result: Record<string, PipelineCard[]> = {};
    
    Object.keys(allCards).forEach(stage => {
      result[stage] = allCards[stage].filter(card => {
        const isCorrectType = (view === 'SALES' && card.type === 'CLIENT') || (view === 'PROCUREMENT' && card.type === 'SUPPLIER');
        
        if (stage === 'CLOSED' && card.closed_at) {
          const closedDate = new Date(card.closed_at);
          const diffDays = Math.ceil(Math.abs(now.getTime() - closedDate.getTime()) / (1000 * 60 * 60 * 24));
          return isCorrectType && diffDays <= 30;
        }
        return isCorrectType;
      });
    });
    return result;
  }, [allCards, view]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;
    console.log(`Moving ${activeId} to ${overId}`);
  };

  return (
    <div className="h-full flex flex-col bg-[#121214] animate-fade-in">
      {!hideHeader && (
        <header className="flex items-center justify-between px-8 py-5 border-b border-zinc-900 bg-[#121214] shrink-0">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-zinc-100 mb-1 tracking-tight">{t('pipeline')}</h1>
            <p className="text-zinc-500 text-sm font-medium">Strategic commercial and procurement flow control.</p>
          </div>
          <div className="flex flex-col items-end">
             <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Credits</span>
             <span className="text-sm font-mono font-bold text-white">4,250</span>
          </div>
        </header>
      )}

      <div className={`flex items-center justify-between px-10 pb-4 ${hideHeader ? 'pt-2' : 'pt-8'}`}>
        <div className="flex gap-4 p-1.5 bg-zinc-900 border border-zinc-800 rounded-lg">
          <button 
            onClick={() => setView('SALES')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${
              view === 'SALES' ? 'bg-zinc-100 text-zinc-950 shadow-xl' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <TrendingUp size={14} /> {t('pipelineInbound')}
          </button>
          <button 
            onClick={() => setView('PROCUREMENT')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${
              view === 'PROCUREMENT' ? 'bg-zinc-100 text-zinc-950 shadow-xl' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <ArrowRightLeft size={14} /> {t('pipelineOutbound')}
          </button>
        </div>

        <div className="flex items-center gap-6">
           <div className="flex flex-col text-right">
              <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">{view === 'SALES' ? t('estValue') : t('estCost')}</span>
              <span className="text-xl font-bold text-white tracking-tighter">€124.5k</span>
           </div>
        </div>
      </div>

      <div className="flex-1 px-8 pb-8 overflow-hidden">
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-6 h-full overflow-x-auto scrollbar-hide pb-4">
            {PIPELINE_STAGES.map(stage => (
              <PipelineColumn 
                key={stage.id} 
                stage={stage} 
                cards={filteredCards[stage.id] || []} 
                type={view}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
};

export default PipelineBoard;
