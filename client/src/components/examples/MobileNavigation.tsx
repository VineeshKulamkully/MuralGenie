import { useState } from 'react';
import { MobileNavigation, type NavigationTab } from '../MobileNavigation';

export default function MobileNavigationExample() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('generate');
  
  return (
    <div className="relative h-20">
      <MobileNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}