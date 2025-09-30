import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { AlertTriangle, Bell, BellOff, CheckCircle, Clock, Filter, Lightbulb, Mail, MessageSquare, Search, Smartphone, Trash2, X, Zap } from 'lucide-react';

// Mock alerts data with district-wise categorization
const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Tomorrow heavy rain predicted. Shift turmeric drying to today',
    titleOdia: 'ଆସନ୍ତାକାଲି ପ୍ରବଳ ବର୍ଷା ହେବ। ଆଜି ହଳଦୀ ଶୁଖାନ୍ତୁ',
    description: 'Weather forecast shows 85% chance of heavy rain tomorrow in Kandhamal district',
    descriptionOdia: 'କନ୍ଧମାଳ ଜିଲ୍ଲାରେ ଆସନ୍ତାକାଲି ୮୫% ପ୍ରବଳ ବର୍ଷାର ସମ୍ଭାବନା',
    timestamp: '2 minutes ago',
    timestampOdia: '୨ ମିନିଟ ପୂର୍ବେ',
    district: 'Kandhamal',
    districtOdia: 'କନ୍ଧମାଳ',
    status: 'active',
    priority: 'high',
    category: 'weather',
    actions: ['Shift drying operations', 'Prepare covered storage']
  },
  {
    id: 2,
    type: 'optimization',
    title: 'Solar surplus 11am–2pm. Run irrigation pumps now',
    titleOdia: 'ସକାଳ ୧୧ଟାରୁ ଅପରାହ୍ନ ୨ଟା ଅତିରିକ୍ତ ସୌର ଶକ୍ତି। ପାମ୍ପ ଚାଲାନ୍ତୁ',
    description: 'High solar generation expected in Kalahandi. Optimal time for energy-intensive agricultural operations',
    descriptionOdia: 'କଳାହାଣ୍ଡିରେ ଉଚ୍ଚ ସୌର ଉତ୍ପାଦନ ଆଶା। ଶକ୍ତି-ଧାରଣକାରୀ କୃଷି କାର୍ଯ୍ୟ ପାଇଁ ଉତ୍ତମ ସମୟ',
    timestamp: '15 minutes ago',
    timestampOdia: '୧୫ ମିନିଟ ପୂର୍ବେ',
    district: 'Kalahandi',
    districtOdia: 'କଳାହାଣ୍ଡି',
    status: 'active',
    priority: 'medium',
    category: 'optimization',
    actions: ['Start irrigation pumps', 'Run rice mills', 'Activate processing units']
  },
  {
    id: 3,
    type: 'community',
    title: 'Koraput microgrid surplus +12 kWh → available for Boudh microgrid',
    titleOdia: 'କୋରାପୁଟ ମାଇକ୍ରୋଗ୍ରିଡ଼ରେ ଅତିରିକ୍ତ +୧୨ kWh → ବୌଦ୍ଧ ମାଇକ୍ରୋଗ୍ରିଡ଼ ପାଇଁ ଉପଲବ୍ଧ',
    description: 'Inter-microgrid energy sharing opportunity detected. Koraput can supply excess energy to neighboring communities',
    descriptionOdia: 'ମାଇକ୍ରୋଗ୍ରିଡ଼ ମଧ୍ୟରେ ଶକ୍ତି ବାଣ୍ଟିବାର ସୁଯୋଗ। କୋରାପୁଟ ପଡ଼ୋଶୀ ସମ୍ପ୍ରଦାୟକୁ ଅତିରିକ୍ତ ଶକ୍ତି ଯୋଗାଇ ପାରିବ',
    timestamp: '1 hour ago',
    timestampOdia: '୧ ଘଣ୍ଟା ପୂର୍ବେ',
    district: 'Koraput',
    districtOdia: 'କୋରାପୁଟ',
    status: 'pending',
    priority: 'low',
    category: 'community',
    actions: ['Share surplus', 'Contact Boudh microgrid', 'Enable energy transfer']
  },
  {
    id: 4,
    type: 'maintenance',
    title: 'Spice drying units maintenance scheduled',
    titleOdia: 'ମସଲା ଶୁଖାଇବା ୟୁନିଟ ରକ୍ଷଣାବେକ୍ଷଣ ନିର୍ଧାରିତ',
    description: 'Preventive maintenance for turmeric and cardamom drying equipment in Kandhamal district',
    descriptionOdia: 'କନ୍ଧମାଳ ଜିଲ୍ଲାରେ ହଳଦୀ ଏବଂ ଏଲାଚ ଶୁଖାଇବା ଯନ୍ত୍ର ପାଇଁ ପ୍ରତିରୋଧକ ରକ୍ଷଣାବେକ୍ଷଣ',
    timestamp: '3 hours ago',
    timestampOdia: '୩ ଘଣ୍ଟା ପୂର୍ବେ',
    district: 'Kandhamal',
    districtOdia: 'କନ୍ଧମାଳ',
    status: 'acknowledged',
    priority: 'medium',
    category: 'maintenance',
    actions: ['Schedule downtime', 'Prepare backup systems', 'Contact technician']
  },
  {
    id: 5,
    type: 'success',
    title: 'Rice mill operations optimized successfully',
    titleOdia: 'ଚାଉଳ ମିଲ୍ କାର୍ଯ୍ୟ ସଫଳତାର ସହିତ ଅପ୍ଟିମାଇଜ୍ ହେଲା',
    description: 'Sundargarh district achieved 94% energy efficiency during peak solar hours',
    descriptionOdia: 'ସୁନ୍ଦରଗଡ଼ ଜିଲ୍ଲା ଶିଖର ସୌର ଘଣ୍ଟାରେ ୯୪% ଶକ୍ତି ଦକ୍ଷତା ହାସଲ କରିଛି',
    timestamp: '5 hours ago',
    timestampOdia: '୫ ଘଣ୍ଟା ପୂର୍ବେ',
    district: 'Sundargarh',
    districtOdia: 'ସୁନ୍ଦରଗଡ଼',
    status: 'resolved',
    priority: 'info',
    category: 'performance',
    actions: []
  },
  {
    id: 6,
    type: 'info',
    title: 'Fish cold storage pre-cooling completed',
    titleOdia: 'ମାଛ କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍ ପ୍ରି-କୁଲିଂ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା',
    description: 'Ganjam district fisheries cold storage successfully pre-cooled during solar peak hours',
    descriptionOdia: 'ଗଞ୍ଜାମ ଜିଲ୍ଲା ମତ୍ସ୍ୟ କୋଲ୍ଡ ଷ୍ଟୋରେଜ୍ ସୌର ଶିଖର ଘଣ୍ଟାରେ ସଫଳତାର ସହିତ ପ୍ରି-କୁଲ୍ ହେଲା',
    timestamp: '6 hours ago',
    timestampOdia: '୬ ଘଣ୍ଟା ପୂର୍ବେ',
    district: 'Ganjam',
    districtOdia: 'ଗଞ୍ଜାମ',
    status: 'auto-resolved',
    priority: 'info',
    category: 'agriculture',
    actions: []
  }
];

const notifications = [
  {
    id: 1,
    title: 'Daily Energy Report Ready',
    message: 'Your daily energy report for September 20, 2025 is now available.',
    timestamp: '8:00 AM',
    type: 'report',
    read: false
  },
  {
    id: 2,
    title: 'Maintenance Window Scheduled',
    message: 'System maintenance scheduled for September 22, 2025 at 2:00 AM.',
    timestamp: 'Yesterday',
    type: 'maintenance',
    read: true
  },
  {
    id: 3,
    title: 'Optimization Savings',
    message: 'Smart scheduling saved ₹245 in energy costs yesterday.',
    timestamp: 'Yesterday',
    type: 'savings',
    read: true
  },
  {
    id: 4,
    title: 'Weather Alert',
    message: 'Heavy cloud cover expected tomorrow. Solar generation may be reduced.',
    timestamp: '2 days ago',
    type: 'weather',
    read: false
  }
];

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
    case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    case 'optimization': return <Lightbulb className="w-5 h-5 text-blue-500" />;
    case 'info': return <Bell className="w-5 h-5 text-blue-500" />;
    case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
    default: return <Bell className="w-5 h-5 text-gray-500" />;
  }
};

const getAlertColor = (type: string) => {
  switch (type) {
    case 'critical': return 'border-red-200 bg-red-50';
    case 'warning': return 'border-yellow-200 bg-yellow-50';
    case 'optimization': return 'border-blue-200 bg-blue-50';
    case 'info': return 'border-blue-200 bg-blue-50';
    case 'success': return 'border-green-200 bg-green-50';
    default: return 'border-gray-200 bg-gray-50';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-100 text-red-800';
    case 'medium': return 'bg-yellow-100 text-yellow-800';
    case 'low': return 'bg-blue-100 text-blue-800';
    case 'info': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export function AlertsNotifications() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterDistrict, setFilterDistrict] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [language, setLanguage] = useState('english');

  const filteredAlerts = alerts.filter(alert => {
    if (filterStatus !== 'all' && alert.status !== filterStatus) return false;
    if (filterPriority !== 'all' && alert.priority !== filterPriority) return false;
    if (filterDistrict !== 'all' && alert.district.toLowerCase() !== filterDistrict) return false;
    if (searchTerm && !alert.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !alert.description.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const districts = ['Koraput', 'Kalahandi', 'Kandhamal', 'Boudh', 'Sundargarh', 'Keonjhar', 'Dhenkanal', 'Ganjam', 'Balangir', 'Jharsuguda'];

  const alertSummary = {
    total: alerts.length,
    active: alerts.filter(a => a.status === 'active').length,
    critical: alerts.filter(a => a.type === 'critical').length,
    warning: alerts.filter(a => a.type === 'warning').length
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {language === 'english' ? 'District-wise Alerts & Notifications' : 'ଜିଲ୍ଲାଭିତ୍ତିକ ଆଲର୍ଟ ଏବଂ ବିଜ୍ଞପ୍ତି'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'english' 
              ? 'Monitor agricultural and energy alerts across Odisha districts' 
              : 'ଓଡ଼ିଶା ଜିଲ୍ଲାଗୁଡ଼ିକରେ କୃଷି ଏବଂ ଶକ୍ତି ଆଲର୍ଟ ମନିଟର କରନ୍ତୁ'
            }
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
            <Filter className="w-4 h-4 mr-2" />
            {language === 'english' ? 'Filters' : 'ଫିଲ୍ଟର'}
          </Button>
          <Button>
            <Bell className="w-4 h-4 mr-2" />
            {language === 'english' ? 'Mark All Read' : 'ସବୁ ପଢ଼ିଲା ଚିହ୍ନିତ କରନ୍ତୁ'}
          </Button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Alerts</p>
                <p className="text-2xl font-bold">{alertSummary.total}</p>
              </div>
              <Bell className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-orange-600">{alertSummary.active}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Critical</p>
                <p className="text-2xl font-bold text-red-600">{alertSummary.critical}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Warnings</p>
                <p className="text-2xl font-bold text-yellow-600">{alertSummary.warning}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="alerts">System Alerts</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder={language === 'english' ? 'Search alerts...' : 'ଆଲର୍ଟ ଖୋଜନ୍ତୁ...'}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterDistrict} onValueChange={setFilterDistrict}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder={language === 'english' ? 'District' : 'ଜିଲ୍ଲା'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{language === 'english' ? 'All Districts' : 'ସବୁ ଜିଲ୍ଲା'}</SelectItem>
                    {districts.map(district => (
                      <SelectItem key={district} value={district.toLowerCase()}>{district}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder={language === 'english' ? 'Status' : 'ସ୍ଥିତି'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{language === 'english' ? 'All Status' : 'ସବୁ ସ୍ଥିତି'}</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="acknowledged">Acknowledged</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="auto-resolved">Auto-resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder={language === 'english' ? 'Priority' : 'ପ୍ରାଥମିକତା'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{language === 'english' ? 'All Priority' : 'ସବୁ ପ୍ରାଥମିକତା'}</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <Card key={alert.id} className={`${getAlertColor(alert.type)} border-l-4`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">
                            {language === 'english' ? alert.title : (alert.titleOdia || alert.title)}
                          </h3>
                          <Badge className={getPriorityColor(alert.priority)}>
                            {alert.priority}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {language === 'english' ? alert.description : (alert.descriptionOdia || alert.description)}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{language === 'english' ? alert.timestamp : (alert.timestampOdia || alert.timestamp)}</span>
                          <span>•</span>
                          <span>{language === 'english' ? alert.district : (alert.districtOdia || alert.district)}</span>
                          <span>•</span>
                          <span className="capitalize">{alert.category}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {alert.actions.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-medium mb-2">Recommended Actions:</p>
                      <div className="flex flex-wrap gap-2">
                        {alert.actions.map((action, index) => (
                          <Button key={index} variant="outline" size="sm">
                            {action}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Notifications</CardTitle>
              <CardDescription>System updates and information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border rounded-lg ${
                      !notification.read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{notification.title}</h4>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Alert Preferences</CardTitle>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium">Push Notifications</p>
                      <p className="text-xs text-muted-foreground">Receive alerts on your device</p>
                    </div>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Email Notifications</p>
                      <p className="text-xs text-muted-foreground">Get alerts via email</p>
                    </div>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-sm font-medium">SMS Alerts</p>
                      <p className="text-xs text-muted-foreground">Critical alerts via SMS</p>
                    </div>
                  </div>
                  <Switch checked={false} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="text-sm font-medium">Slack Integration</p>
                      <p className="text-xs text-muted-foreground">Send alerts to Slack channel</p>
                    </div>
                  </div>
                  <Switch checked={false} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alert Types</CardTitle>
                <CardDescription>Choose which types of alerts to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Critical Alerts</p>
                    <p className="text-xs text-muted-foreground">System failures and emergencies</p>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Performance Warnings</p>
                    <p className="text-xs text-muted-foreground">Efficiency and performance issues</p>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Optimization Suggestions</p>
                    <p className="text-xs text-muted-foreground">AI-powered recommendations</p>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Maintenance Reminders</p>
                    <p className="text-xs text-muted-foreground">Scheduled maintenance notifications</p>
                  </div>
                  <Switch checked={true} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Weather Updates</p>
                    <p className="text-xs text-muted-foreground">Weather-related notifications</p>
                  </div>
                  <Switch checked={false} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Daily Reports</p>
                    <p className="text-xs text-muted-foreground">Daily energy generation summaries</p>
                  </div>
                  <Switch checked={true} />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>Customize when alerts are triggered</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Battery Temperature (°C)</label>
                    <Input type="number" value="50" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Low Battery Level (%)</label>
                    <Input type="number" value="20" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Grid Frequency Deviation (Hz)</label>
                    <Input type="number" value="0.5" step="0.1" className="mt-1" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Solar Efficiency Drop (%)</label>
                    <Input type="number" value="10" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Communication Timeout (min)</label>
                    <Input type="number" value="5" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Power Quality Threshold (%)</label>
                    <Input type="number" value="5" className="mt-1" />
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button>Save Threshold Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}