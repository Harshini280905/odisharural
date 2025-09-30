import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Switch } from './ui/switch';
import { AlertTriangle, Battery, CheckCircle, Clock, MapPin, Settings, Wifi, WifiOff, Zap, Thermometer, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Mock device data
const devices = [
  {
    id: 1,
    name: 'PV Array 1',
    type: 'Solar Panel',
    status: 'Online',
    location: 'Rooftop Section A',
    power: 85.2,
    maxPower: 100,
    efficiency: 94,
    temperature: 45,
    lastSeen: '2 min ago',
    firmware: 'v2.1.4',
    connectivity: 'LoRaWAN',
    alerts: []
  },
  {
    id: 2,
    name: 'PV Array 2',
    type: 'Solar Panel',
    status: 'Online',
    location: 'Rooftop Section B',
    power: 78.6,
    maxPower: 100,
    efficiency: 91,
    temperature: 47,
    lastSeen: '1 min ago',
    firmware: 'v2.1.4',
    connectivity: 'LoRaWAN',
    alerts: ['High temperature']
  },
  {
    id: 3,
    name: 'Battery Bank 1',
    type: 'Battery Storage',
    status: 'Charging',
    location: 'Storage Room A',
    power: 25.4,
    maxPower: 50,
    efficiency: 97,
    temperature: 28,
    lastSeen: '30 sec ago',
    firmware: 'v1.8.2',
    connectivity: 'Ethernet',
    alerts: []
  },
  {
    id: 4,
    name: 'Battery Bank 2',
    type: 'Battery Storage',
    status: 'Standby',
    location: 'Storage Room B',
    power: 0,
    maxPower: 50,
    efficiency: 98,
    temperature: 26,
    lastSeen: '45 sec ago',
    firmware: 'v1.8.2',
    connectivity: 'Ethernet',
    alerts: []
  },
  {
    id: 5,
    name: 'Wind Turbine 1',
    type: 'Wind Generator',
    status: 'Online',
    location: 'Tower Position 1',
    power: 12.3,
    maxPower: 25,
    efficiency: 87,
    temperature: 35,
    lastSeen: '3 min ago',
    firmware: 'v3.0.1',
    connectivity: 'Cellular',
    alerts: []
  },
  {
    id: 6,
    name: 'Grid Inverter',
    type: 'Power Electronics',
    status: 'Online',
    location: 'Control Room',
    power: 156.8,
    maxPower: 200,
    efficiency: 96,
    temperature: 42,
    lastSeen: '15 sec ago',
    firmware: 'v4.2.1',
    connectivity: 'Ethernet',
    alerts: []
  },
  {
    id: 7,
    name: 'Weather Station',
    type: 'Sensor',
    status: 'Offline',
    location: 'Rooftop Center',
    power: 0.05,
    maxPower: 0.1,
    efficiency: 0,
    temperature: 32,
    lastSeen: '15 min ago',
    firmware: 'v1.5.3',
    connectivity: 'WiFi',
    alerts: ['Connection lost']
  },
  {
    id: 8,
    name: 'Smart Meter',
    type: 'Monitoring',
    status: 'Online',
    location: 'Main Distribution Panel',
    power: 0.2,
    maxPower: 0.5,
    efficiency: 100,
    temperature: 38,
    lastSeen: '5 sec ago',
    firmware: 'v2.3.0',
    connectivity: 'Ethernet',
    alerts: []
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Online': return 'bg-green-100 text-green-800 border-green-200';
    case 'Charging': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Standby': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Offline': return 'bg-red-100 text-red-800 border-red-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getConnectivityIcon = (connectivity: string, status: string) => {
  if (status === 'Offline') {
    return <WifiOff className="w-4 h-4 text-red-500" />;
  }
  return <Wifi className="w-4 h-4 text-green-500" />;
};

export function DeviceManagement() {
  const [selectedDevice, setSelectedDevice] = useState(devices[0]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const filteredDevices = devices.filter(device => {
    if (filterStatus !== 'all' && device.status.toLowerCase() !== filterStatus) return false;
    if (filterType !== 'all' && device.type.toLowerCase().replace(' ', '-') !== filterType) return false;
    return true;
  });

  const deviceSummary = {
    total: devices.length,
    online: devices.filter(d => d.status === 'Online' || d.status === 'Charging').length,
    offline: devices.filter(d => d.status === 'Offline').length,
    alerts: devices.reduce((sum, d) => sum + d.alerts.length, 0)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Device Management</h1>
          <p className="text-muted-foreground">Monitor and control all microgrid devices</p>
        </div>
        <Button>
          <Settings className="w-4 h-4 mr-2" />
          System Settings
        </Button>
      </div>

      {/* Device Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Devices</p>
                <p className="text-2xl font-bold">{deviceSummary.total}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-green-600">{deviceSummary.online}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-red-600">{deviceSummary.offline}</p>
              </div>
              <WifiOff className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold text-yellow-600">{deviceSummary.alerts}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Device List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Device List</CardTitle>
                <div className="flex items-center gap-3">
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="charging">Charging</SelectItem>
                      <SelectItem value="standby">Standby</SelectItem>
                      <SelectItem value="offline">Offline</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Device Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="solar-panel">Solar Panel</SelectItem>
                      <SelectItem value="battery-storage">Battery Storage</SelectItem>
                      <SelectItem value="wind-generator">Wind Generator</SelectItem>
                      <SelectItem value="power-electronics">Power Electronics</SelectItem>
                      <SelectItem value="sensor">Sensor</SelectItem>
                      <SelectItem value="monitoring">Monitoring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredDevices.map((device) => (
                  <div
                    key={device.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedDevice.id === device.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedDevice(device)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{device.name}</h3>
                        <p className="text-sm text-muted-foreground">{device.type}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getConnectivityIcon(device.connectivity, device.status)}
                        <Badge className={getStatusColor(device.status)}>
                          {device.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Power:</span>
                        <div className="font-medium">{device.power} kW</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Efficiency:</span>
                        <div className="font-medium">{device.efficiency}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Seen:</span>
                        <div className="font-medium">{device.lastSeen}</div>
                      </div>
                    </div>

                    {device.alerts.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-yellow-700">{device.alerts.join(', ')}</span>
                      </div>
                    )}

                    <Progress value={(device.power / device.maxPower) * 100} className="mt-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Device Details */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Device Details</CardTitle>
              <CardDescription>{selectedDevice.name}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="controls">Controls</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge className={getStatusColor(selectedDevice.status)}>
                        {selectedDevice.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Location</span>
                      <span className="text-sm font-medium">{selectedDevice.location}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Type</span>
                      <span className="text-sm font-medium">{selectedDevice.type}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Connectivity</span>
                      <div className="flex items-center gap-2">
                        {getConnectivityIcon(selectedDevice.connectivity, selectedDevice.status)}
                        <span className="text-sm font-medium">{selectedDevice.connectivity}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Firmware</span>
                      <span className="text-sm font-medium">{selectedDevice.firmware}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Power Output</span>
                          <span className="text-sm font-medium">{selectedDevice.power} / {selectedDevice.maxPower} kW</span>
                        </div>
                        <Progress value={(selectedDevice.power / selectedDevice.maxPower) * 100} />
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Efficiency</span>
                          <span className="text-sm font-medium">{selectedDevice.efficiency}%</span>
                        </div>
                        <Progress value={selectedDevice.efficiency} />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Temperature</span>
                        <div className="flex items-center gap-1">
                          <Thermometer className="w-4 h-4 text-orange-500" />
                          <span className="text-sm font-medium">{selectedDevice.temperature}°C</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedDevice.alerts.length > 0 && (
                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-3 text-yellow-700">Active Alerts</h4>
                      <div className="space-y-2">
                        {selectedDevice.alerts.map((alert, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm text-yellow-700">{alert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="controls" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Device Power</p>
                        <p className="text-xs text-muted-foreground">Enable/disable device</p>
                      </div>
                      <Switch checked={selectedDevice.status !== 'Offline'} />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Auto Mode</p>
                        <p className="text-xs text-muted-foreground">AI-controlled operation</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Alerts</p>
                        <p className="text-xs text-muted-foreground">Push notifications</p>
                      </div>
                      <Switch checked={true} />
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    <h4 className="font-medium">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure Device
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Clock className="w-4 h-4 mr-2" />
                        Schedule Maintenance
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Zap className="w-4 h-4 mr-2" />
                        Reset Device
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <MapPin className="w-4 h-4 mr-2" />
                        Update Location
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}