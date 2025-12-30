
import React, { useState, useEffect } from 'react';
import { User as AppUser } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';
import CRM from './CRM';
import PipelineBoard from './PipelineBoard';
import Logistics from './Logistics';
import Settings from './Settings';
import EmailCampaigns from './EmailCampaigns';

type ViewMode = 'LIST' | 'PIPELINE' | 'LOGISTICS' | 'EMAIL' | 'SETUP';

interface CRMManagerProps {
  user: AppUser;
  initialMode?: ViewMode;
}

const CRMManager: React.FC<CRMManagerProps> = ({ user, initialMode }) => {
  const [viewMode, setViewMode] = useState<ViewMode>(initialMode || 'LIST');

  useEffect(() => {
    if (initialMode) {
      setViewMode(initialMode);
    }
  }, [initialMode]);

  return (
    <div className="min-h-full flex flex-col bg-zinc-950 animate-fade-in h-full overflow-hidden">
      <div className="flex-1 flex flex-col h-full min-h-0">
        {viewMode === 'LIST' && (
          <div className="flex-1 h-full animate-fade-in">
            <CRM user={user} hideHeader={false} />
          </div>
        )}
        {viewMode === 'PIPELINE' && (
          <div className="flex-1 h-full animate-fade-in">
            <PipelineBoard hideHeader={false} />
          </div>
        )}
        {viewMode === 'LOGISTICS' && (
          <div className="flex-1 h-full animate-fade-in">
            <Logistics />
          </div>
        )}
        {viewMode === 'EMAIL' && (
          <div className="flex-1 h-full animate-fade-in">
            <EmailCampaigns />
          </div>
        )}
        {viewMode === 'SETUP' && (
          <div className="flex-1 h-full animate-fade-in">
            <Settings />
          </div>
        )}
      </div>
    </div>
  );
};

export default CRMManager;
