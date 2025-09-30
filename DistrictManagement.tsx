import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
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
  Clock,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Settings
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// District data for Odisha
const odishaDistricts = [
  {
    id: 'koraput',
    name: 'Koraput',
    nameOdia: 'କୋରାପୁଟ',
    population: '1.38M',
    agriculture: ['Rice', 'Coffee', 'Spices', 'Horticulture'],
    shiftableLoads: [
      { name: 'Irrigation Pumps', icon: Droplets, power: 45, hours: '6-8, 16-18', priority: 'high' },
      { name: 'Rice Mills', icon: Factory, power: 25, hours: '10-15', priority: 'medium' },
      { name: 'Spice Drying', icon: Wind, power: 15, hours: '11-16', priority: 'medium' },
      { name: 'Coffee Processing', icon: Factory, power: 20, hours: '9-17', priority: 'low' }
    ],
    nonShiftableLoads: [
      { name: 'Hospitals', icon: Hospital, power: 12, priority: 'critical' },
      { name: 'Cold Storage', icon: Snowflake, power: 18, priority: 'high' },
      { name: 'Street Lights', icon: Sun, power: 8, priority: 'medium' }
    ],
    currentStatus: {
      generation: 85,
      demand: 92,
      surplus: -7,
      efficiency: 89
    },
    forecast: {
      solar: 95,
      wind: 45,
      demand: 88
    }
  },
  {
    id: 'kalahandi',
    name: 'Kalahandi',
    nameOdia: 'କଳାହାଣ୍ଡି',
    population: '1.57M',
    agriculture: ['Paddy', 'Pulses', 'Oilseeds', 'Turmeric'],
    shiftableLoads: [
      { name: 'Irrigation Pumps', icon: Droplets, power: 55, hours: '6-8, 16-18', priority: 'high' },
      { name: 'Turmeric Processing', icon: Factory, power: 30, hours: '10-16', priority: 'medium' },
      { name: 'Grain Mills', icon: Factory, power: 35, hours: '9-17', priority: 'medium' },
      { name: 'Oil Processing', icon: Factory, power: 22, hours: '11-15', priority: 'low' }
    ],
    nonShiftableLoads: [
      { name: 'Health Centers', icon: Hospital, power: 15, priority: 'critical' },
      { name: 'Cold Chain', icon: Snowflake, power: 25, priority: 'high' },
      { name: 'Community Centers', icon: Sun, power: 10, priority: 'medium' }
    ],
    currentStatus: {
      generation: 78,
      demand: 95,
      surplus: -17,
      efficiency: 85
    },
    forecast: {
      solar: 88,
      wind: 52,
      demand: 92
    }
  },
  {
    id: 'kandhamal',
    name: 'Kandhamal',
    nameOdia: 'କନ୍ଧମାଳ',
    population: '0.73M',
    agriculture: ['Turmeric', 'Ginger', 'Coffee', 'Cardamom'],
    shiftableLoads: [
      { name: 'Spice Drying', icon: Wind, power: 35, hours: '10-16', priority: 'high' },
      { name: 'Processing Units', icon: Factory, power: 28, hours: '9-15', priority: 'medium' },
      { name: 'Irrigation Systems', icon: Droplets, power: 20, hours: '6-8, 17-19', priority: 'medium' }
    ],
    nonShiftableLoads: [
      { name: 'Medical Facilities', icon: Hospital, power: 8, priority: 'critical' },
      { name: 'Cold Storage', icon: Snowflake, power: 12, priority: 'high' }
    ],
    currentStatus: {
      generation: 65,
      demand: 58,
      surplus: 7,
      efficiency: 92
    },
    forecast: {
      solar: 72,
      wind: 38,
      demand: 62
    }
  },
  {
    id: 'sundargarh',
    name: 'Sundargarh',
    nameOdia: 'ସୁନ୍ଦରଗଡ଼',
    population: '2.08M',
    agriculture: ['Rice', 'Vegetables', 'Mining Support'],
    shiftableLoads: [
      { name: 'Mining Pumps', icon: Factory, power: 85, hours: '22-6', priority: 'high' },
      { name: 'Steel Processing', icon: Factory, power: 120, hours: '23-5', priority: 'medium' },
      { name: 'Irrigation Pumps', icon: Droplets, power: 40, hours: '6-8, 16-18', priority: 'medium' }
    ],
    nonShiftableLoads: [
      { name: 'Hospitals', icon: Hospital, power: 25, priority: 'critical' },
      { name: 'Industrial Safety', icon: Factory, power: 30, priority: 'critical' },
      { name: 'Emergency Services', icon: Zap, power: 15, priority: 'critical' }
    ],
    currentStatus: {
      generation: 145,
      demand: 178,
      surplus: -33,
      efficiency: 91
    },
    forecast: {
      solar: 125,
      wind: 85,
      demand: 165
    }
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const getStatusColor = (surplus: number) => {
  if (surplus >= 10) return 'text-green-600 bg-green-50 border-green-200';
  if (surplus >= 0) return 'text-blue-600 bg-blue-50 border-blue-200';
  if (surplus >= -10) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  return 'text-red-600 bg-red-50 border-red-200';
};

export function DistrictManagement() {
  const [selectedDistrict, setSelectedDistrict] = useState(odishaDistricts[0]);
  const [language, setLanguage] = useState('english');

  const totalGeneration = odishaDistricts.reduce((sum, d) => sum + d.currentStatus.generation, 0);
  const totalDemand = odishaDistricts.reduce((sum, d) => sum + d.currentStatus.demand, 0);
  const avgEfficiency = odishaDistricts.reduce((sum, d) => sum + d.currentStatus.efficiency, 0) / odishaDistricts.length;

  const districtChartData = odishaDistricts.map(d => ({
    name: d.name,
    generation: d.currentStatus.generation,
    demand: d.currentStatus.demand,
    surplus: d.currentStatus.surplus
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {language === 'english' ? 'Odisha Rural Microgrid Network' : 'ଓଡ଼ିଶା ଗ୍ରାମୀଣ ମାଇକ୍ରୋଗ୍ରିଡ୍ ନେଟୱାର୍କ'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'english' 
              ? 'District-wise renewable energy monitoring and load management' 
              : 'ଜିଲ୍ଲାଭିତ୍ତିକ ନବୀକରଣଯୋଗ୍ୟ ଶକ୍ତି ମନିଟରିଂ'}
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
            <MapPin className="w-4 h-4 mr-2" />
            {language === 'english' ? 'View Map' : 'ମାନଚିତ୍ର ଦେଖନ୍ତୁ'}
          </Button>
        </div>
      </div>

      {/* State Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Total Generation' : 'ମୋଟ ଉତ୍ପାଦନ'}
                </p>
                <p className="text-2xl font-bold">{totalGeneration} kW</p>
              </div>
              <Sun className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Total Demand' : 'ମୋଟ ଚାହିଦା'}
                </p>
                <p className="text-2xl font-bold">{totalDemand} kW</p>
              </div>
              <Zap className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Net Balance' : 'ନେଟ ବ୍ୟାଲେନ୍ସ'}
                </p>
                <p className={`text-2xl font-bold ${totalGeneration - totalDemand >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {totalGeneration - totalDemand > 0 ? '+' : ''}{totalGeneration - totalDemand} kW
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Avg Efficiency' : 'ଗଡ଼ ଦକ୍ଷତା'}
                </p>
                <p className="text-2xl font-bold">{avgEfficiency.toFixed(1)}%</p>
              </div>
              <Settings className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* District Overview Chart */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'english' ? 'District-wise Energy Balance' : 'ଜିଲ୍ଲାଭିତ୍ତିକ ଶକ୍ତି ସନ୍ତୁଳନ'}
          </CardTitle>
          <CardDescription>
            {language === 'english' 
              ? 'Real-time generation vs demand across districts' 
              : 'ଜିଲ୍ଲାଗୁଡ଼ିକରେ ଉତ୍ପାଦନ ବନାମ ଚାହିଦା'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={districtChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="generation" name="Generation" fill="#10B981" />
              <Bar dataKey="demand" name="Demand" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* District List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'Districts' : 'ଜିଲ୍ଲାଗୁଡ଼ିକ'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {odishaDistricts.map((district) => (
                  <div
                    key={district.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedDistrict.id === district.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedDistrict(district)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-medium">
                          {language === 'english' ? district.name : district.nameOdia}
                        </h3>
                        <p className="text-xs text-muted-foreground">{district.population}</p>
                      </div>
                      <Badge className={getStatusColor(district.currentStatus.surplus)}>
                        {district.currentStatus.surplus > 0 ? 'Surplus' : 'Deficit'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>{district.currentStatus.generation}kW Gen</span>
                      <span>{district.currentStatus.demand}kW Demand</span>
                    </div>
                    <Progress 
                      value={(district.currentStatus.generation / district.currentStatus.demand) * 100} 
                      className="mt-2" 
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* District Details */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? selectedDistrict.name : selectedDistrict.nameOdia}
                {' - '}
                {language === 'english' ? 'Load Management' : 'ଲୋଡ଼ ପରିଚାଳନା'}
              </CardTitle>
              <CardDescription>
                {language === 'english' 
                  ? 'Shiftable and non-shiftable load analysis' 
                  : 'ଶିଫ୍ଟଯୋଗ୍ୟ ଏବଂ ଅଶିଫ୍ଟଯୋଗ୍ୟ ଲୋଡ଼ ବିଶ୍ଳେଷଣ'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="shiftable" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="shiftable">
                    {language === 'english' ? 'Shiftable Loads' : 'ଶିଫ୍ଟଯୋଗ୍ୟ ଲୋଡ଼'}
                  </TabsTrigger>
                  <TabsTrigger value="critical">
                    {language === 'english' ? 'Critical Loads' : 'ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଲୋଡ଼'}
                  </TabsTrigger>
                  <TabsTrigger value="forecast">
                    {language === 'english' ? 'Forecast' : 'ପୂର୍ବାନୁମାନ'}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="shiftable" className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {selectedDistrict.shiftableLoads.map((load, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <load.icon className="w-6 h-6 text-blue-500" />
                            <div>
                              <h4 className="font-medium">{load.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {language === 'english' ? 'Optimal hours:' : 'ଉତ୍ତମ ସମୟ:'} {load.hours}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{load.power} kW</p>
                            <Badge 
                              className={
                                load.priority === 'high' ? 'bg-red-100 text-red-800' :
                                load.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }
                            >
                              {load.priority}
                            </Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full">
                          <Clock className="w-4 h-4 mr-2" />
                          {language === 'english' ? 'Schedule Shift' : 'ସିଫ୍ଟ ସମୟ ସ୍ଥିର କରନ୍ତୁ'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="critical" className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {selectedDistrict.nonShiftableLoads.map((load, index) => (
                      <div key={index} className="p-4 border rounded-lg bg-red-50 border-red-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <load.icon className="w-6 h-6 text-red-500" />
                            <div>
                              <h4 className="font-medium">{load.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {language === 'english' ? 'Always-on critical load' : 'ସର୍ବଦା ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଲୋଡ଼'}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{load.power} kW</p>
                            <Badge className="bg-red-100 text-red-800">
                              {load.priority}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="forecast" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">
                          {language === 'english' ? 'Tomorrow\'s Generation' : 'ଆସନ୍ତାକାଲି ଉତ୍ପାଦନ'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Sun className="w-4 h-4 text-yellow-500" />
                              <span className="text-sm">Solar</span>
                            </div>
                            <span className="font-medium">{selectedDistrict.forecast.solar} kW</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Wind className="w-4 h-4 text-blue-500" />
                              <span className="text-sm">Wind</span>
                            </div>
                            <span className="font-medium">{selectedDistrict.forecast.wind} kW</span>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t">
                            <span className="font-medium">Total Expected</span>
                            <span className="font-bold text-green-600">
                              {selectedDistrict.forecast.solar + selectedDistrict.forecast.wind} kW
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">
                          {language === 'english' ? 'Recommended Actions' : 'ସୁପାରିଶିତ କାର୍ଯ୍ୟ'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedDistrict.forecast.solar + selectedDistrict.forecast.wind > selectedDistrict.forecast.demand ? (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-medium text-green-800">
                                  {language === 'english' ? 'Surplus Expected' : 'ଅତିରିକ୍ତ ଶକ୍ତି ଆଶା'}
                                </span>
                              </div>
                              <p className="text-xs text-green-700">
                                {language === 'english' 
                                  ? 'Schedule heavy loads between 10 AM - 3 PM'
                                  : 'ସକାଳ ୧୦ଟାରୁ ଅପରାହ୍ନ ୩ଟା ମଧ୍ୟରେ ଭାରୀ ଲୋଡ଼ ଚାଲାନ୍ତୁ'}
                              </p>
                            </div>
                          ) : (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                                <span className="text-sm font-medium text-red-800">
                                  {language === 'english' ? 'Deficit Expected' : 'ଅଭାବ ଆଶା'}
                                </span>
                              </div>
                              <p className="text-xs text-red-700">
                                {language === 'english' 
                                  ? 'Reduce non-essential loads, prepare backup'
                                  : 'ଅନାବଶ୍ୟକ ଲୋଡ଼ କମ କରନ୍ତୁ, ବ୍ୟାକଅପ୍ ପ୍ରସ୍ତୁତ କରନ୍ତୁ'}
                              </p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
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