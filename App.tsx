import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Analytics } from './components/Analytics';
import { DeviceManagement } from './components/DeviceManagement';
import { AlertsNotifications } from './components/AlertsNotifications';
import { DistrictManagement } from './components/DistrictManagement';
import { CommunitySharing } from './components/CommunitySharing';
import { InfographicDiagram } from './components/InfographicDiagram';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from './components/ui/sidebar';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { 
  LayoutDashboard, 
  BarChart3, 
  Settings, 
  Bell, 
  Zap, 
  Sun, 
  Battery, 
  Wifi,
  User,
  LogOut,
  ChevronDown,
  MapPin,
  Users,
  FileImage
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'districts', label: 'District Management', icon: MapPin, badge: 2 },
    { id: 'community', label: 'Community Sharing', icon: Users },
    { id: 'alerts', label: 'Alerts & Notifications', icon: Bell, badge: 5 },
    { id: 'infographic', label: 'System Architecture', icon: FileImage },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'devices', label: 'Device Management', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'districts':
        return <DistrictManagement />;
      case 'community':
        return <CommunitySharing />;
      case 'alerts':
        return <AlertsNotifications />;
      case 'infographic':
        return <InfographicDiagram />;
      case 'analytics':
        return <Analytics />;
      case 'devices':
        return <DeviceManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background">
        <Sidebar className="border-r">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Smart Microgrid</h1>
                <p className="text-xs text-muted-foreground">SIH 2025 Prototype</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4">
            {/* System Status */}
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-800">System Online</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="flex items-center gap-1">
                  <Sun className="w-3 h-3 text-yellow-500" />
                  <span>156kW</span>
                </div>
                <div className="flex items-center gap-1">
                  <Battery className="w-3 h-3 text-green-500" />
                  <span>87%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wifi className="w-3 h-3 text-blue-500" />
                  <span>8/8</span>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => setActiveTab(item.id)}
                    isActive={activeTab === item.id}
                    className="w-full justify-start"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge className="ml-auto bg-red-100 text-red-800">
                        {item.badge}
                      </Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            {/* Quick Stats */}
            <div className="mt-6 space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground px-2">Quick Stats</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                  <span className="text-xs text-muted-foreground">Today's Generation</span>
                  <span className="text-xs font-medium">2.4 MWh</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                  <span className="text-xs text-muted-foreground">Grid Independence</span>
                  <span className="text-xs font-medium text-green-600">94%</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                  <span className="text-xs text-muted-foreground">Cost Savings</span>
                  <span className="text-xs font-medium text-green-600">₹1,280</span>
                </div>
              </div>
            </div>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">SIH Team 2025</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
              <Button variant="ghost" size="sm">
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </SidebarProvider>
  );
}