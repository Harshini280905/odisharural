import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  Users, 
  MapPin, 
  Zap, 
  ArrowLeftRight, 
  Send, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Battery,
  Wifi,
  DollarSign,
  Handshake
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Mock data for nearby microgrids
const nearbyMicrogrids = [
  {
    id: 'koraput-1',
    name: 'Koraput Central',
    nameOdia: 'କୋରାପୁଟ ମଧ୍ୟସ୍ଥଳ',
    distance: '2.5 km',
    status: 'surplus',
    available: 12,
    capacity: 85,
    reliability: 94,
    pricePerKWh: 4.2,
    community: 'Rice Farmers Cooperative',
    connection: 'strong',
    lastUpdate: '2 min ago'
  },
  {
    id: 'kalahandi-2',
    name: 'Kalahandi West',
    nameOdia: 'କଳାହାଣ୍ଡି ପଶ୍ଚିମ',
    distance: '5.8 km',
    status: 'deficit',
    needed: 8,
    capacity: 65,
    reliability: 89,
    pricePerKWh: 4.8,
    community: 'Turmeric Growers Union',
    connection: 'moderate',
    lastUpdate: '5 min ago'
  },
  {
    id: 'kandhamal-1',
    name: 'Kandhamal Hills',
    nameOdia: 'କନ୍ଧମାଳ ପାହାଡ଼',
    distance: '8.2 km',
    status: 'surplus',
    available: 15,
    capacity: 55,
    reliability: 96,
    pricePerKWh: 3.9,
    community: 'Spice Processing Collective',
    connection: 'strong',
    lastUpdate: '1 min ago'
  },
  {
    id: 'boudh-1',
    name: 'Boudh Valley',
    nameOdia: 'ବୌଦ୍ଧ ଉପତ୍ୟକା',
    distance: '12.1 km',
    status: 'deficit',
    needed: 5,
    capacity: 40,
    reliability: 91,
    pricePerKWh: 5.1,
    community: 'Agricultural Cooperative',
    connection: 'weak',
    lastUpdate: '8 min ago'
  },
  {
    id: 'sundargarh-3',
    name: 'Sundargarh Mining',
    nameOdia: 'ସୁନ୍ଦରଗଡ଼ ଖଣି',
    distance: '15.3 km',
    status: 'surplus',
    available: 25,
    capacity: 150,
    reliability: 98,
    pricePerKWh: 3.5,
    community: 'Mining Cooperative',
    connection: 'strong',
    lastUpdate: '3 min ago'
  }
];

// Trading history
const tradingHistory = [
  {
    id: 1,
    date: '2025-09-20',
    time: '14:30',
    partner: 'Koraput Central',
    type: 'received',
    amount: 8,
    price: 4.2,
    duration: '2 hours',
    status: 'completed',
    savings: 15.2
  },
  {
    id: 2,
    date: '2025-09-20',
    time: '11:15',
    partner: 'Kandhamal Hills',
    type: 'shared',
    amount: 5,
    price: 3.9,
    duration: '1.5 hours',
    status: 'completed',
    savings: 8.7
  },
  {
    id: 3,
    date: '2025-09-19',
    time: '16:45',
    partner: 'Boudh Valley',
    type: 'received',
    amount: 12,
    price: 5.1,
    duration: '3 hours',
    status: 'completed',
    savings: 22.4
  }
];

// Energy sharing trends
const sharingTrends = [
  { hour: '06:00', shared: 5, received: 12, net: -7 },
  { hour: '09:00', shared: 8, received: 15, net: -7 },
  { hour: '12:00', shared: 20, received: 3, net: 17 },
  { hour: '15:00', shared: 18, received: 5, net: 13 },
  { hour: '18:00', shared: 10, received: 18, net: -8 },
  { hour: '21:00', shared: 2, received: 22, net: -20 }
];

export function CommunitySharing() {
  const [language, setLanguage] = useState('english');
  const [selectedMicrogrid, setSelectedMicrogrid] = useState(null);
  const [requestAmount, setRequestAmount] = useState('');
  const [shareAmount, setShareAmount] = useState('');

  const totalAvailable = nearbyMicrogrids
    .filter(m => m.status === 'surplus')
    .reduce((sum, m) => sum + m.available, 0);

  const totalNeeded = nearbyMicrogrids
    .filter(m => m.status === 'deficit')
    .reduce((sum, m) => sum + m.needed, 0);

  const avgPrice = nearbyMicrogrids.reduce((sum, m) => sum + m.pricePerKWh, 0) / nearbyMicrogrids.length;

  const getStatusColor = (status) => {
    return status === 'surplus' 
      ? 'bg-green-100 text-green-800 border-green-200'
      : 'bg-red-100 text-red-800 border-red-200';
  };

  const getConnectionIcon = (connection) => {
    const strength = connection === 'strong' ? 3 : connection === 'moderate' ? 2 : 1;
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className={`w-1 h-3 rounded ${
              i <= strength ? 'bg-green-500' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {language === 'english' ? 'Community Energy Sharing' : 'ସମୁଦାୟ ଶକ୍ତି ବାଣ୍ଟିବା'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'english' 
              ? 'Inter-microgrid energy trading and collaboration' 
              : 'ମାଇକ୍ରୋଗ୍ରିଡ଼ ମଧ୍ୟରେ ଶକ୍ତି ବ୍ୟବସାୟ ଏବଂ ସହଯୋଗ'}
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
          <Button>
            <Handshake className="w-4 h-4 mr-2" />
            {language === 'english' ? 'New Partnership' : 'ନୂଆ ସାଝିଦାରୀ'}
          </Button>
        </div>
      </div>

      {/* Network Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Available to Share' : 'ବାଣ୍ଟିବାକୁ ଉପଲବ୍ଧ'}
                </p>
                <p className="text-2xl font-bold text-green-600">{totalAvailable} kW</p>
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
                  {language === 'english' ? 'Total Needed' : 'ମୋଟ ଆବଶ୍ୟକତା'}
                </p>
                <p className="text-2xl font-bold text-red-600">{totalNeeded} kW</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Avg Price' : 'ଗଡ଼ ମୂଲ୍ୟ'}
                </p>
                <p className="text-2xl font-bold">₹{avgPrice.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">per kWh</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {language === 'english' ? 'Active Partners' : 'ସକ୍ରିୟ ସାଥୀ'}
                </p>
                <p className="text-2xl font-bold">{nearbyMicrogrids.length}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nearby Microgrids */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'Nearby Microgrids' : 'ନିକଟସ୍ଥ ମାଇକ୍ରୋଗ୍ରିଡ଼'}
              </CardTitle>
              <CardDescription>
                {language === 'english' 
                  ? 'Available partners for energy sharing' 
                  : 'ଶକ୍ତି ବାଣ୍ଟିବା ପାଇଁ ଉପଲବ୍ଧ ସାଥୀମାନେ'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nearbyMicrogrids.map((microgrid) => (
                  <div key={microgrid.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                          <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-medium">
                            {language === 'english' ? microgrid.name : microgrid.nameOdia}
                          </h3>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{microgrid.distance}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Wifi className="w-3 h-3" />
                              {getConnectionIcon(microgrid.connection)}
                            </div>
                            <span>{microgrid.lastUpdate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(microgrid.status)}>
                          {microgrid.status === 'surplus' 
                            ? (language === 'english' ? 'Surplus' : 'ଅତିରିକ୍ତ')
                            : (language === 'english' ? 'Deficit' : 'ଅଭାବ')
                          }
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {microgrid.reliability}% reliable
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">
                          {microgrid.status === 'surplus' ? 'Available' : 'Needed'}
                        </p>
                        <p className="font-medium text-sm">
                          {microgrid.status === 'surplus' ? microgrid.available : microgrid.needed} kW
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Capacity</p>
                        <p className="font-medium text-sm">{microgrid.capacity} kW</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Price</p>
                        <p className="font-medium text-sm">₹{microgrid.pricePerKWh}/kWh</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">{microgrid.community}</p>
                        <Progress 
                          value={(microgrid.capacity - (microgrid.available || microgrid.needed || 0)) / microgrid.capacity * 100} 
                          className="w-32 mt-1" 
                        />
                      </div>
                      <div className="flex gap-2">
                        {microgrid.status === 'surplus' ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" onClick={() => setSelectedMicrogrid(microgrid)}>
                                <Send className="w-4 h-4 mr-1" />
                                {language === 'english' ? 'Request' : 'ଅନୁରୋଧ'}
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>
                                  {language === 'english' ? 'Request Energy' : 'ଶକ୍ତି ଅନୁରୋଧ କରନ୍ତୁ'}
                                </DialogTitle>
                                <DialogDescription>
                                  {language === 'english' 
                                    ? `Request energy from ${microgrid.name}. Available: ${microgrid.available} kW`
                                    : `${microgrid.nameOdia}ରୁ ଶକ୍ତି ଅନୁରୋଧ କରନ୍ତୁ। ଉପଲବ୍ଧ: ${microgrid.available} kW`
                                  }
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">
                                    {language === 'english' ? 'Amount (kW)' : 'ପରିମାଣ (kW)'}
                                  </label>
                                  <Input
                                    type="number"
                                    value={requestAmount}
                                    onChange={(e) => setRequestAmount(e.target.value)}
                                    max={microgrid.available}
                                    placeholder="Enter amount"
                                  />
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Duration:</span>
                                  <span>2-4 hours (estimated)</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Cost:</span>
                                  <span>₹{(parseFloat(requestAmount || '0') * microgrid.pricePerKWh).toFixed(2)}</span>
                                </div>
                                <Button className="w-full">
                                  {language === 'english' ? 'Send Request' : 'ଅନୁରୋଧ ପଠାନ୍ତୁ'}
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        ) : (
                          <Button size="sm" variant="outline">
                            <ArrowLeftRight className="w-4 h-4 mr-1" />
                            {language === 'english' ? 'Offer Help' : 'ସାହାଯ୍ୟ ପ୍ରଦାନ'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Status */}
        <div className="space-y-6">
          {/* Current Status */}
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'Your Status' : 'ଆପଣଙ୍କର ସ୍ଥିତି'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Battery className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    {language === 'english' ? 'Surplus Available' : 'ଅତିରିକ୍ତ ଉପଲବ୍ଧ'}
                  </span>
                </div>
                <p className="text-2xl font-bold text-green-600">7 kW</p>
                <p className="text-xs text-green-700">
                  {language === 'english' ? 'Can share for next 3 hours' : 'ଆଗାମୀ ୩ ଘଣ୍ଟା ପାଇଁ ବାଣ୍ଟି ପାରିବେ'}
                </p>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium">
                    {language === 'english' ? 'Share Amount (kW)' : 'ବାଣ୍ଟିବା ପରିମାଣ (kW)'}
                  </label>
                  <Input
                    type="number"
                    value={shareAmount}
                    onChange={(e) => setShareAmount(e.target.value)}
                    max={7}
                    placeholder="0-7 kW"
                  />
                </div>
                <Button className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  {language === 'english' ? 'Offer to Network' : 'ନେଟୱାର୍କକୁ ଅଫର କରନ୍ତୁ'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Today's Trading */}
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'Today\'s Activity' : 'ଆଜିର କାର୍ଯ୍ୟକଳାପ'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {language === 'english' ? 'Energy Shared' : 'ବାଣ୍ଟିଥିବା ଶକ୍ତି'}
                </span>
                <span className="font-medium text-green-600">12 kWh</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {language === 'english' ? 'Energy Received' : 'ପାଇଥିବା ଶକ୍ତି'}
                </span>
                <span className="font-medium text-blue-600">8 kWh</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {language === 'english' ? 'Cost Savings' : 'ଖର୍ଚ୍ଚ ସଞ୍ଚୟ'}
                </span>
                <span className="font-medium text-green-600">₹46.30</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm font-medium">
                  {language === 'english' ? 'Net Contribution' : 'ନେଟ ଅବଦାନ'}
                </span>
                <span className="font-bold text-green-600">+4 kWh</span>
              </div>
            </CardContent>
          </Card>

          {/* Community Score */}
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'english' ? 'Community Score' : 'ସମୁଦାୟ ସ୍କୋର'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-blue-600 mb-2">92</div>
                <Badge className="bg-blue-100 text-blue-800">
                  {language === 'english' ? 'Excellent Contributor' : 'ଉତ୍କୃଷ୍ଟ ଅବଦାନକାରୀ'}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Reliability</span>
                  <span>96%</span>
                </div>
                <div className="flex justify-between">
                  <span>Response Time</span>
                  <span>2.3 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Transactions</span>
                  <span>47</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sharing Trends & History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'english' ? 'Energy Sharing Trends' : 'ଶକ୍ତି ବାଣ୍ଟିବା ଧାରା'}
            </CardTitle>
            <CardDescription>
              {language === 'english' ? 'Daily sharing patterns' : 'ଦୈନିକ ବାଣ୍ଟିବା ଧାରା'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={sharingTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="shared" stroke="#10B981" name="Shared" strokeWidth={2} />
                <Line type="monotone" dataKey="received" stroke="#3B82F6" name="Received" strokeWidth={2} />
                <Line type="monotone" dataKey="net" stroke="#8B5CF6" name="Net" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'english' ? 'Recent Transactions' : 'ସମ୍ପ୍ରତି କାରବାର'}
            </CardTitle>
            <CardDescription>
              {language === 'english' ? 'Your energy trading history' : 'ଆପଣଙ୍କର ଶକ୍ତି ବ୍ୟବସାୟ ଇତିହାସ'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tradingHistory.map((trade) => (
                <div key={trade.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {trade.type === 'shared' ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-blue-500" />
                      )}
                      <span className="font-medium text-sm">{trade.partner}</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {trade.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                    <div>
                      <span className="font-medium">{trade.amount} kW</span>
                      <br />
                      <span>{trade.duration}</span>
                    </div>
                    <div>
                      <span>₹{trade.price}/kWh</span>
                      <br />
                      <span>{trade.time}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-green-600 font-medium">
                        ₹{trade.savings} saved
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}