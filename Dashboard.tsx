import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Battery, Zap, Sun, Cloud, AlertTriangle, Droplets, Wind, Thermometer, Activity, TrendingUp, TrendingDown, Lightbulb, MapPin, Wheat, Factory, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Mock data for demonstration
const energyData = [
  { time: '00:00', solar: 0, consumption: 45, battery: 78, grid: 45 },
  { time: '06:00', solar: 15, consumption: 52, battery: 72, grid: 37 },
  { time: '09:00', solar: 85, consumption: 68, battery: 85, grid: 0 },
  { time: '12:00', solar: 120, consumption: 75, battery: 95, grid: 0 },
  { time: '15:00', solar: 95, consumption: 82, battery: 89, grid: 0 },
  { time: '18:00', solar: 25, consumption: 95, battery: 65, grid: 70 },
  { time: '21:00', solar: 0, consumption: 78, battery: 58, grid: 78 },
];

const loadForecast = [
  { hour: 'Now', predicted: 85, actual: 82 },
  { hour: '+1h', predicted: 92, actual: null },
  { hour: '+2h', predicted: 88, actual: null },
  { hour: '+3h', predicted: 95, actual: null },
  { hour: '+4h', predicted: 78, actual: null },
  { hour: '+5h', predicted: 65, actual: null },
];

const deviceStatus = [
  { name: 'PV Array 1', status: 'Online', power: '85 kW', efficiency: 94 },
  { name: 'PV Array 2', status: 'Online', power: '78 kW', efficiency: 91 },
  { name: 'Battery Bank 1', status: 'Charging', power: '25 kW', efficiency: 97 },
  { name: 'Battery Bank 2', status: 'Standby', power: '0 kW', efficiency: 98 },
  { name: 'Wind Turbine', status: 'Online', power: '12 kW', efficiency: 87 },
  { name: 'Grid Inverter', status: 'Online', power: '156 kW', efficiency: 96 },
];

const storageData = [
  { name: 'Battery', value: 85 },
  { name: 'Supercapacitor', value: 92 },
  { name: 'Available', value: 23 },
];

// Today's Predictions for Odisha
const todayPrediction = {
  solar: 156.8,
  wind: 42.3,
  totalGeneration: 199.1,
  expectedDemand: 185.6,
  surplus: 13.5
};

// Weather forecast for tomorrow
const tomorrowWeather = {
  condition: 'sunny',
  conditionOdia: 'ଖରାଦିନ',
  temperature: 32,
  description: 'Clear skies, optimal solar conditions',
  descriptionOdia: 'ସଫା ଆକାଶ, ଉତ୍ତମ ସୌର ଅବସ୍ଥା',
  solarYield: 95
};

// Load shift notifications
const loadShiftAlerts = [
  {
    district: 'Kalahandi',
    districtOdia: 'କଳାହାଣ୍ଡି',
    message: 'Pre-shift irrigation and rice milling to 10am–3pm (solar peak)',
    messageOdia: 'ସକାଳ ୧୦ଟାରୁ ଅପରାହ୍ନ ୩ଟା ପର୍ଯ୍ୟନ୍ତ ଜଳସେଚନ ଏବଂ ଚାଉଳ ମିଲ୍ ଚାଲାନ୍ତୁ',
    priority: 'high',
    type: 'preshift'
  },
  {
    district: 'Kandhamal',
    districtOdia: 'କନ୍ଧମାଳ',
    message: 'Tomorrow heavy rain predicted. Shift turmeric drying to today',
    messageOdia: 'ଆସନ୍ତାକାଲି ପ୍ରବଳ ବର୍ଷା ହେବ। ଆଜି ହଳଦୀ ଶୁଖାନ୍ତୁ',
    priority: 'medium',
    type: 'weather'
  },
  {
    district: 'Koraput',
    districtOdia: 'କୋରାପୁଟ',
    message: 'Solar surplus 11am–2pm. Run irrigation pumps now',
    messageOdia: 'ସକାଳ ୧୧ଟାରୁ ଅପରାହ୍ନ ୨ଟା ଅତିରିକ୍ତ ସୌର ଶକ୍ତି। ପାମ୍ପ ଚାଲାନ୍ତୁ',
    priority: 'high',
    type: 'surplus'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

export function Dashboard() {
  const [language, setLanguage] = useState('english');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {language === 'english' 
              ? 'Odisha Rural Microgrid Dashboard' 
              : 'ଓଡ଼ିଶା ଗ୍ରାମୀଣ ମାଇକ୍ରୋଗ୍ରିଡ଼ ଡ୍ୟାସବୋର୍ଡ'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'english' 
              ? 'Smart energy management for rural communities' 
              : 'ଗ୍ରାମୀଣ ସମ୍ପ୍ରଦାୟ ପାଇଁ ସ୍ମାର୍ଟ ଶକ୍ତି ପରିଚାଳନା'}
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
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <Activity className="w-4 h-4 mr-1" />
            {language === 'english' ? 'System Online' : 'ସିଷ୍ଟମ ଅନଲାଇନ'}
          </Badge>
        </div>
      </div>

      {/* Today's Predictions */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-yellow-500" />
            {language === 'english' ? 'Today\'s Energy Predictions' : 'ଆଜିର ଶକ୍ତି ପୂର୍ବାନୁମାନ'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Sun className="w-6 h-6 text-yellow-500 mr-2" />
                <span className="text-sm font-medium">
                  {language === 'english' ? 'Solar Generation' : 'ସୌର ଉତ୍ପାଦନ'}
                </span>
              </div>
              <div className="text-2xl font-bold text-yellow-600">{todayPrediction.solar} kW</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Wind className="w-6 h-6 text-blue-500 mr-2" />
                <span className="text-sm font-medium">
                  {language === 'english' ? 'Wind Generation' : 'ପବନ ଉତ୍ପାଦନ'}
                </span>
              </div>
              <div className="text-2xl font-bold text-blue-600">{todayPrediction.wind} kW</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-purple-500 mr-2" />
                <span className="text-sm font-medium">
                  {language === 'english' ? 'Expected Demand' : 'ଆଶାକରାଯାଉଥିବା ଚାହିଦା'}
                </span>
              </div>
              <div className="text-2xl font-bold text-purple-600">{todayPrediction.expectedDemand} kW</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-green-500 mr-2" />
                <span className="text-sm font-medium">
                  {language === 'english' ? 'Predicted Surplus' : 'ପୂର୍ବାନୁମାନିତ ଅତିରିକ୍ତ'}
                </span>
              </div>
              <div className={`text-2xl font-bold ${todayPrediction.surplus > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {todayPrediction.surplus > 0 ? '+' : ''}{todayPrediction.surplus} kW
              </div>
            </div>
          </div>
          
          {/* Demand vs Supply Comparison */}
          <div className="mt-6 p-4 bg-white rounded-lg border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">
                {language === 'english' ? 'Demand vs Supply Status' : 'ଚାହିଦା ବନାମ ଯୋଗାଣ ସ୍ଥିତି'}
              </h3>
              <Badge className={todayPrediction.surplus > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                {todayPrediction.surplus > 0 
                  ? (language === 'english' ? 'Surplus' : 'ଅତିରିକ୍ତ')
                  : (language === 'english' ? 'Deficit' : 'ଅଭାବ')
                }
              </Badge>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>{language === 'english' ? 'Total Generation' : 'ମୋଟ ଉତ୍ପାଦନ'}</span>
                  <span className="font-medium">{todayPrediction.totalGeneration} kW</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>{language === 'english' ? 'Expected Demand' : 'ଆଶାକରାଯାଉଥିବା ଚାହିଦା'}</span>
                  <span className="font-medium">{todayPrediction.expectedDemand} kW</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tomorrow's Weather Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-blue-500" />
            {language === 'english' ? 'Tomorrow\'s Weather Forecast' : 'ଆସନ୍ତାକାଲି ପାଗ ପୂର୍ବାନୁମାନ'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Sun className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold capitalize">
                  {language === 'english' ? tomorrowWeather.condition : tomorrowWeather.conditionOdia}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {language === 'english' ? tomorrowWeather.description : tomorrowWeather.descriptionOdia}
                </p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Thermometer className="w-4 h-4 text-red-500" />
                    <span>{tomorrowWeather.temperature}°C</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Sun className="w-4 h-4 text-yellow-500" />
                    <span>{tomorrowWeather.solarYield}% {language === 'english' ? 'solar yield' : 'ସୌର ଫଳନ'}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-green-100 text-green-800">
                {language === 'english' ? 'Optimal Conditions' : 'ଉତ୍ତମ ଅବସ୍ଥା'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Load Shift Notification Bar */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="font-semibold text-amber-800">
              {language === 'english' ? 'Smart Load Shift Recommendations' : 'ସ୍ମାର୍ଟ ଲୋଡ଼ ସିଫ୍ଟ ସୁପାରିଶ'}
            </h3>
          </div>
          <div className="space-y-3">
            {loadShiftAlerts.map((alert, index) => (
              <div key={index} className="p-3 bg-white rounded-lg border border-amber-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                      {alert.type === 'preshift' && <Clock className="w-4 h-4 text-amber-600" />}
                      {alert.type === 'weather' && <Cloud className="w-4 h-4 text-blue-600" />}
                      {alert.type === 'surplus' && <Zap className="w-4 h-4 text-green-600" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">
                          {language === 'english' ? alert.district : alert.districtOdia}
                        </span>
                        <Badge 
                          className={
                            alert.priority === 'high' ? 'bg-red-100 text-red-800' :
                            alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }
                        >
                          {alert.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700">
                        {language === 'english' ? alert.message : alert.messageOdia}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    {language === 'english' ? 'Apply' : 'ପ୍ରୟୋଗ କରନ୍ତୁ'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Energy Flow (24h)</CardTitle>
            <CardDescription>Solar generation, consumption, and storage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="solar" stackId="1" stroke="#FBBF24" fill="#FEF3C7" />
                <Area type="monotone" dataKey="consumption" stackId="2" stroke="#EF4444" fill="#FEE2E2" />
                <Area type="monotone" dataKey="battery" stackId="3" stroke="#10B981" fill="#D1FAE5" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Load Prediction</CardTitle>
            <CardDescription>Predicted vs actual energy demand</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={loadForecast}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="predicted" fill="#3B82F6" />
                <Bar dataKey="actual" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Weather & Storage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="w-5 h-5" />
              Weather Forecast
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1606834230438-f3b80fe1ae4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwc3RhdGlvbiUyMG1vbml0b3Jpbmd8ZW58MXx8fHwxNzU4MzI3MjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Weather monitoring"
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <div className="font-medium">Partly Cloudy</div>
                  <div className="text-sm text-muted-foreground">28°C</div>
                </div>
              </div>
              <Sun className="w-8 h-8 text-yellow-500" />
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-blue-500" />
                <span>12 km/h</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span>45%</span>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-red-500" />
                <span>28°C</span>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-yellow-500" />
                <span>UV: 7</span>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Expected solar yield: 95% of capacity
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Storage Distribution</CardTitle>
            <CardDescription>Hybrid storage system status</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={storageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {storageData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span>{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Smart Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-medium">Load Shift Recommendation</span>
              </div>
              <p className="text-xs text-yellow-700 mt-1">
                Consider shifting washing machine to 2 PM for optimal solar usage
              </p>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium">Peak Efficiency</span>
              </div>
              <p className="text-xs text-green-700 mt-1">
                System operating at 94% efficiency - optimal conditions
              </p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Weather Update</span>
              </div>
              <p className="text-xs text-blue-700 mt-1">
                Clear skies expected tomorrow - prepare for high generation
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Status */}
      <Card>
        <CardHeader>
          <CardTitle>Device Status</CardTitle>
          <CardDescription>Real-time monitoring of all microgrid components</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deviceStatus.map((device) => (
              <div key={device.name} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{device.name}</span>
                  <Badge 
                    variant={device.status === 'Online' ? 'default' : device.status === 'Charging' ? 'secondary' : 'outline'}
                    className={
                      device.status === 'Online' ? 'bg-green-100 text-green-800' :
                      device.status === 'Charging' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }
                  >
                    {device.status}
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground mb-1">Power: {device.power}</div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Efficiency</span>
                  <span className="text-sm font-medium">{device.efficiency}%</span>
                </div>
                <Progress value={device.efficiency} className="mt-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}