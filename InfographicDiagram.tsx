import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  MapPin, 
  Wheat, 
  Droplets, 
  Factory, 
  Hospital, 
  Snowflake, 
  Wind, 
  Sun, 
  Zap,
  ArrowDown,
  ArrowRight,
  Users,
  Brain,
  Smartphone,
  TrendingUp,
  Cloud,
  Activity,
  Database,
  Wifi
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// District-wise load icons mapping
const districtData = [
  {
    name: 'Koraput',
    nameOdia: 'କୋରାପୁଟ',
    position: { x: 20, y: 65 },
    loads: ['rice', 'coffee', 'spices', 'horticulture'],
    status: 'surplus'
  },
  {
    name: 'Kalahandi',
    nameOdia: 'କଳାହାଣ୍ଡି',
    position: { x: 35, y: 45 },
    loads: ['paddy', 'pulses', 'turmeric', 'oilseeds'],
    status: 'deficit'
  },
  {
    name: 'Kandhamal',
    nameOdia: 'କନ୍ଧମାଳ',
    position: { x: 55, y: 55 },
    loads: ['turmeric', 'ginger', 'coffee', 'cardamom'],
    status: 'surplus'
  },
  {
    name: 'Boudh',
    nameOdia: 'ବୌଦ୍ଧ',
    position: { x: 50, y: 35 },
    loads: ['agriculture', 'cooperative'],
    status: 'deficit'
  },
  {
    name: 'Sundargarh',
    nameOdia: 'ସୁନ୍ଦରଗଡ଼',
    position: { x: 25, y: 15 },
    loads: ['mining', 'steel', 'vegetables'],
    status: 'surplus'
  },
  {
    name: 'Ganjam',
    nameOdia: 'ଗଞ୍ଜାମ',
    position: { x: 70, y: 75 },
    loads: ['fisheries', 'textiles', 'agriculture'],
    status: 'balanced'
  }
];

const getLoadIcon = (load: string) => {
  switch (load) {
    case 'rice':
    case 'paddy':
      return <Wheat className="w-4 h-4 text-green-600" />;
    case 'irrigation':
      return <Droplets className="w-4 h-4 text-blue-600" />;
    case 'processing':
    case 'mills':
    case 'steel':
    case 'mining':
      return <Factory className="w-4 h-4 text-gray-600" />;
    case 'hospital':
    case 'health':
      return <Hospital className="w-4 h-4 text-red-600" />;
    case 'cold-storage':
    case 'fisheries':
      return <Snowflake className="w-4 h-4 text-cyan-600" />;
    default:
      return <Zap className="w-4 h-4 text-yellow-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'surplus':
      return 'bg-green-500';
    case 'deficit':
      return 'bg-red-500';
    case 'balanced':
      return 'bg-blue-500';
    default:
      return 'bg-gray-500';
  }
};

export function InfographicDiagram() {
  const [language, setLanguage] = useState('english');
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {language === 'english' ? 'System Architecture & Workflow' : 'ସିଷ୍ଟମ ଆର୍କିଟେକଚର ଏବଂ କାର୍ଯ୍ୟ ପ୍ରବାହ'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'english' 
              ? 'Visual representation of Odisha rural microgrid network' 
              : 'ଓଡ଼ିଶା ଗ୍ରାମୀଣ ମାଇକ୍ରୋଗ୍ରିଡ଼ ନେଟୱାର୍କର ଦୃଶ୍ୟମାନ ଉପସ୍ଥାପନା'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="odia">ଓଡ଼ିଆ</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            {language === 'english' ? 'Export Diagram' : 'ଚିତ୍ର ରପ୍ତାନି କରନ୍ତୁ'}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="map">
            {language === 'english' ? 'Odisha District Map' : 'ଓଡ଼ିଶା ଜିଲ୍ଲା ମାନଚିତ୍ର'}
          </TabsTrigger>
          <TabsTrigger value="workflow">
            {language === 'english' ? 'System Workflow' : 'ସିଷ୍ଟମ କାର୍ଯ୍ୟ ପ୍ରବାହ'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'District-wise Load Shifting Strategy - Odisha' : 'ଜିଲ୍ଲାଭିତ୍ତିକ ଲୋଡ଼ ସିଫ୍ଟିଂ ରଣନୀତି - ଓଡ଼ିଶା'}
              </CardTitle>
              <CardDescription>
                {language === 'english' 
                  ? 'Shift daytime agro loads (pumps, mills, drying) into solar peak hours (10 AM–3 PM). Protect critical non-shiftable loads (cold chain, health, safety).'
                  : 'ଦିନର କୃଷି ଲୋଡ଼ (ପମ୍ପ, ମିଲ୍, ଶୁଖାଇବା) ସୌର ଶିଖର ଘଣ୍ଟା (ସକାଳ ୧୦ଟା-ଅପରାହ୍ନ ୩ଟା)କୁ ସ୍ଥାନାନ୍ତର କରନ୍ତୁ। ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଲୋଡ଼ (କୋଲ୍ଡ ଚେନ୍, ସ୍ବାସ୍ଥ୍ୟ, ସୁରକ୍ଷା) ସୁରକ୍ଷିତ କରନ୍ତୁ।'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* Odisha Map Background */}
                <div className="relative w-full h-96 bg-gradient-to-b from-green-100 to-green-200 rounded-lg border-2 border-green-300 overflow-hidden">
                  {/* Background map image */}
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1717700299773-1accc14b67f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZGlzaGElMjBtYXAlMjBpbmRpYSUyMHN0YXRlJTIwb3V0bGluZXxlbnwxfHx8fDE3NTkxOTQ5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Odisha state map"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                  />
                  
                  {/* District markers */}
                  {districtData.map((district, index) => (
                    <div
                      key={district.name}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${district.position.x}%`, top: `${district.position.y}%` }}
                    >
                      {/* District marker */}
                      <div className="relative">
                        <div className={`w-4 h-4 rounded-full ${getStatusColor(district.status)} border-2 border-white shadow-lg`}></div>
                        
                        {/* District info card */}
                        <div className="absolute left-6 top-0 bg-white rounded-lg shadow-lg border p-3 min-w-48 z-10">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-sm">
                              {language === 'english' ? district.name : district.nameOdia}
                            </h4>
                            <Badge className={
                              district.status === 'surplus' ? 'bg-green-100 text-green-800' :
                              district.status === 'deficit' ? 'bg-red-100 text-red-800' :
                              'bg-blue-100 text-blue-800'
                            }>
                              {district.status}
                            </Badge>
                          </div>
                          
                          {/* Load icons */}
                          <div className="grid grid-cols-2 gap-2">
                            {district.loads.slice(0, 4).map((load, loadIndex) => (
                              <div key={loadIndex} className="flex items-center gap-2">
                                {getLoadIcon(load)}
                                <span className="text-xs capitalize">{load}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    <span className="text-sm">
                      {language === 'english' ? 'Surplus (can share energy)' : 'ଅତିରିକ୍ତ (ଶକ୍ତି ବାଣ୍ଟିପାରେ)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span className="text-sm">
                      {language === 'english' ? 'Deficit (needs energy)' : 'ଅଭାବ (ଶକ୍ତି ଦରକାର)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                    <span className="text-sm">
                      {language === 'english' ? 'Balanced (self-sufficient)' : 'ସନ୍ତୁଳିତ (ଆତ୍ମନିର୍ଭର)'}
                    </span>
                  </div>
                </div>

                {/* Load type icons legend */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-green-600" />
                    <span className="text-sm">
                      {language === 'english' ? 'Agriculture (Rice/Paddy)' : 'କୃଷି (ଚାଉଳ/ଧାନ)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">
                      {language === 'english' ? 'Irrigation Pumps' : 'ଜଳସେଚନ ପମ୍ପ'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Factory className="w-4 h-4 text-gray-600" />
                    <span className="text-sm">
                      {language === 'english' ? 'Processing Units' : 'ପ୍ରକ୍ରିୟାକରଣ ୟୁନିଟ'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Snowflake className="w-4 h-4 text-cyan-600" />
                    <span className="text-sm">
                      {language === 'english' ? 'Cold Storage' : 'କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'System Workflow - Data → Prediction → Alerts → User Action' : 'ସିଷ୍ଟମ କାର୍ଯ୍ୟ ପ୍ରବାହ - ଡାଟା → ପୂର୍ବାନୁମାନ → ଆଲର୍ଟ → ୟୁଜର କାର୍ଯ୍ୟ'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {/* Step 1: Weather Data Input */}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Cloud className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'english' ? '1. Weather Data Input' : '୧. ପାଗ ତଥ୍ୟ ଇନପୁଟ'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Sun className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium">NASA POWER API</span>
                        </div>
                        <p className="text-xs text-gray-600">Solar, wind, rainfall, temperature data</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Wifi className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium">Local IoT Sensors</span>
                        </div>
                        <p className="text-xs text-gray-600">Pyranometer, anemometer, CT meters</p>
                      </div>
                    </div>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400" />
                </div>

                {/* Step 2: AI Prediction Engine */}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'english' ? '2. AI Prediction Engine (Cloud/Edge)' : '୨. AI ପୂର୍ବାନୁମାନ ଇଞ୍ଜିନ (କ୍ଲାଉଡ/ଏଜ)'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="w-4 h-4 text-purple-500" />
                          <span className="text-sm font-medium">LSTM Model</span>
                        </div>
                        <p className="text-xs text-gray-600">Demand forecasting</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-purple-500" />
                          <span className="text-sm font-medium">Regression Model</span>
                        </div>
                        <p className="text-xs text-gray-600">Solar/wind generation</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Database className="w-4 h-4 text-purple-500" />
                          <span className="text-sm font-medium">Demand vs Supply</span>
                        </div>
                        <p className="text-xs text-gray-600">Balance comparison</p>
                      </div>
                    </div>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400" />
                </div>

                {/* Step 3: Decision Layer */}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Zap className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'english' ? '3. Decision Layer' : '୩. ନିଷ୍ପତ୍ତି ସ୍ତର'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="text-sm font-medium mb-1">If Demand &gt; Supply:</div>
                        <p className="text-xs text-gray-600">Generate pre-shift alerts, request energy from neighbors</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-sm font-medium mb-1">If Supply &gt; Demand:</div>
                        <p className="text-xs text-gray-600">Notify surplus, enable battery charging, share with community</p>
                      </div>
                    </div>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400" />
                </div>

                {/* Step 4: User App/Dashboard */}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'english' ? '4. User App / Dashboard (Mobile)' : '୪. ୟୁଜର ଆପ / ଡ୍ୟାସବୋର୍ଡ (ମୋବାଇଲ)'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium">District Recommendations</span>
                        </div>
                        <p className="text-xs text-gray-600">Location-specific alerts</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium">Community Sharing</span>
                        </div>
                        <p className="text-xs text-gray-600">Inter-microgrid communication</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium">Dual Language</span>
                        </div>
                        <p className="text-xs text-gray-600">English + Odia support</p>
                      </div>
                    </div>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400" />
                </div>

                {/* Step 5: Outcome */}
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      {language === 'english' ? '5. Outcome' : '୫. ଫଳାଫଳ'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="text-sm font-medium mb-1">⚡ Stable Microgrids</div>
                        <p className="text-xs text-gray-600">Renewable-powered rural communities</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="text-sm font-medium mb-1">🌱 Energy Efficiency</div>
                        <p className="text-xs text-gray-600">Optimized agricultural operations</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="text-sm font-medium mb-1">💰 Cost Reduction</div>
                        <p className="text-xs text-gray-600">Reduced diesel cost, extended battery life</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}