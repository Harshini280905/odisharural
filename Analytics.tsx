import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Download, Zap, DollarSign, Leaf, Battery } from 'lucide-react';

// Mock data for analytics
const monthlyData = [
  { month: 'Jan', solar: 1250, consumption: 1100, savings: 850, co2Saved: 2.1 },
  { month: 'Feb', solar: 1180, consumption: 1050, savings: 780, co2Saved: 1.9 },
  { month: 'Mar', solar: 1420, consumption: 1200, savings: 920, co2Saved: 2.3 },
  { month: 'Apr', solar: 1680, consumption: 1300, savings: 1050, co2Saved: 2.8 },
  { month: 'May', solar: 1850, consumption: 1400, savings: 1180, co2Saved: 3.1 },
  { month: 'Jun', solar: 1920, consumption: 1500, savings: 1220, co2Saved: 3.2 },
];

const dailyEfficiency = [
  { day: 'Mon', solarEff: 94, batteryEff: 97, systemEff: 92 },
  { day: 'Tue', solarEff: 96, batteryEff: 98, systemEff: 94 },
  { day: 'Wed', solarEff: 93, batteryEff: 96, systemEff: 90 },
  { day: 'Thu', solarEff: 95, batteryEff: 97, systemEff: 93 },
  { day: 'Fri', solarEff: 97, batteryEff: 98, systemEff: 95 },
  { day: 'Sat', solarEff: 94, batteryEff: 97, systemEff: 92 },
  { day: 'Sun', solarEff: 96, batteryEff: 98, systemEff: 94 },
];

const predictionAccuracy = [
  { hour: '00:00', predicted: 45, actual: 42, accuracy: 93 },
  { hour: '06:00', predicted: 52, actual: 54, accuracy: 96 },
  { hour: '12:00', predicted: 85, actual: 82, accuracy: 96 },
  { hour: '18:00', predicted: 78, actual: 81, accuracy: 96 },
];

export function Analytics() {
  const [timeRange, setTimeRange] = useState('6months');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground">AI-powered energy optimization analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Energy Generated</CardTitle>
            <Zap className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9.3 MWh</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15.2% vs last period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹6,200</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8.3% this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Reduced</CardTitle>
            <Leaf className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15.4 tons</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12.1% reduction
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Efficiency</CardTitle>
            <Battery className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +2.1% improvement
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="energy" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="energy">Energy Flow</TabsTrigger>
          <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
          <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="energy" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Energy Overview</CardTitle>
                <CardDescription>Solar generation vs consumption trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="solar" stackId="1" stroke="#FBBF24" fill="#FEF3C7" />
                    <Area type="monotone" dataKey="consumption" stackId="2" stroke="#EF4444" fill="#FEE2E2" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cost Savings Analysis</CardTitle>
                <CardDescription>Monthly savings through renewable energy</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="savings" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Environmental Impact</CardTitle>
              <CardDescription>CO₂ emissions reduction over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="co2Saved" stroke="#10B981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Efficiency Trends</CardTitle>
              <CardDescription>Daily efficiency metrics for key components</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={dailyEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis domain={[85, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="solarEff" stroke="#FBBF24" strokeWidth={2} name="Solar Efficiency" />
                  <Line type="monotone" dataKey="batteryEff" stroke="#10B981" strokeWidth={2} name="Battery Efficiency" />
                  <Line type="monotone" dataKey="systemEff" stroke="#3B82F6" strokeWidth={2} name="System Efficiency" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Solar Panel Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 mb-2">Excellent</div>
                <div className="text-sm text-muted-foreground mb-4">95.2% average efficiency</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Panel degradation</span>
                    <span className="text-green-600">0.2%/year</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Dust factor</span>
                    <span className="text-yellow-600">2.1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Temperature coefficient</span>
                    <span className="text-green-600">Optimal</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Battery Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-2">Very Good</div>
                <div className="text-sm text-muted-foreground mb-4">97.8% charge efficiency</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Cycle count</span>
                    <span>1,247</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Capacity retention</span>
                    <span className="text-green-600">96.5%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Temperature</span>
                    <span className="text-green-600">25°C</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Grid Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 mb-2">Stable</div>
                <div className="text-sm text-muted-foreground mb-4">99.2% uptime</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Power quality</span>
                    <span className="text-green-600">Good</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Frequency stability</span>
                    <span className="text-green-600">±0.1 Hz</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Voltage regulation</span>
                    <span className="text-green-600">±2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Prediction Accuracy</CardTitle>
              <CardDescription>Machine learning model performance for load forecasting</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={predictionAccuracy}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="predicted" stroke="#3B82F6" fill="#DBEAFE" name="Predicted" />
                  <Area type="monotone" dataKey="actual" stroke="#10B981" fill="#D1FAE5" name="Actual" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Overall Accuracy</span>
                  <Badge className="bg-green-100 text-green-800">95.2%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Mean Absolute Error</span>
                  <span className="text-sm font-medium">2.1 kW</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Root Mean Square Error</span>
                  <span className="text-sm font-medium">3.4 kW</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Weather Integration</span>
                  <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Model Update Frequency</span>
                  <span className="text-sm font-medium">Daily</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Prediction Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-sm font-medium text-blue-800">Next 6 Hours</div>
                  <div className="text-xs text-blue-700">High solar generation expected. Consider pre-cooling systems.</div>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="text-sm font-medium text-yellow-800">Tomorrow</div>
                  <div className="text-xs text-yellow-700">Partial cloud cover may reduce generation by 15%.</div>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-sm font-medium text-green-800">This Week</div>
                  <div className="text-xs text-green-700">Optimal conditions for 5 out of 7 days. Plan heavy loads accordingly.</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Optimization Savings</CardTitle>
                <CardDescription>Cost reduction through AI optimization</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-green-600">₹2,340</div>
                <div className="text-sm text-muted-foreground">Saved this month through smart scheduling</div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Load Shifting</span>
                    <span className="text-sm font-medium text-green-600">₹1,200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Peak Shaving</span>
                    <span className="text-sm font-medium text-green-600">₹680</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Storage Optimization</span>
                    <span className="text-sm font-medium text-green-600">₹460</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optimization Strategies</CardTitle>
                <CardDescription>Active and recommended optimizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-green-800">Smart Water Heating</div>
                    <div className="text-xs text-green-700">Schedule during peak solar hours</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-blue-800">EV Charging Optimization</div>
                    <div className="text-xs text-blue-700">Charge during excess generation</div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-yellow-800">HVAC Pre-cooling</div>
                    <div className="text-xs text-yellow-700">Use excess solar for thermal storage</div>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Recommended</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Demand Response Events</CardTitle>
              <CardDescription>Grid stability support and incentive participation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="text-sm font-medium mb-2">Peak Shaving Events</div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">24</div>
                  <div className="text-xs text-muted-foreground">This month</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="text-sm font-medium mb-2">Incentive Earned</div>
                  <div className="text-2xl font-bold text-green-600 mb-1">₹850</div>
                  <div className="text-xs text-muted-foreground">Grid support rewards</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="text-sm font-medium mb-2">Response Rate</div>
                  <div className="text-2xl font-bold text-purple-600 mb-1">98%</div>
                  <div className="text-xs text-muted-foreground">Successful participation</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}