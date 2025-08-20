'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Bell,
  CalendarIcon,
  CheckCircle,
  Clock,
  Download,
  Package,
  Star,
  AlertTriangle,
} from 'lucide-react';

// Mock data for demonstration
const mockKPIs = {
  jobsCompleted: 24,
  totalJobs: 32,
  avgTime: 3.2,
  satisfaction: 4.7,
  lowStockItems: 3,
  delayedJobs: 2,
};

const mockAlerts = [
  {
    id: 1,
    type: 'inventory',
    message: 'Low inventory: Solar Panels',
    priority: 'high',
  },
  { id: 2, type: 'job', message: 'Job Delayed: #123', priority: 'medium' },
  {
    id: 3,
    type: 'inventory',
    message: 'Low inventory: Inverters',
    priority: 'high',
  },
];

const mockJobs = [
  {
    id: 1,
    time: '9-11AM',
    technician: 'Tech A',
    customer: 'Smith Install',
    status: 'scheduled',
  },
  {
    id: 2,
    time: '9-11AM',
    technician: 'Tech B',
    customer: 'Davis Repair',
    status: 'scheduled',
  },
  {
    id: 3,
    time: '1-3PM',
    technician: 'Tech B',
    customer: 'Johnson Maint',
    status: 'scheduled',
  },
];

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch with theme
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Jobs Completed
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockKPIs.jobsCompleted}/{mockKPIs.totalJobs}
            </div>
            <p className="text-xs text-muted-foreground">
              Today&apos;s progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Time per Job
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockKPIs.avgTime}h</div>
            <p className="text-xs text-muted-foreground">Efficiency metric</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockKPIs.satisfaction}/5</div>
            <p className="text-xs text-muted-foreground">Customer rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Items
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockKPIs.lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Today&apos;s Schedule</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="space-y-4">
              {mockJobs.map((job) => (
                <div key={job.id} className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {job.time}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {job.technician} - {job.customer}
                    </p>
                  </div>
                  <div className="ml-auto font-medium">
                    <Badge
                      variant={
                        job.status === 'scheduled' ? 'default' : 'secondary'
                      }
                    >
                      {job.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button className="w-full mt-4">
                <CalendarIcon className="mr-2 h-4 w-4" /> View Full Calendar
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Alerts & Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start space-x-4 rounded-md border p-4"
                >
                  <AlertTriangle
                    className={`mt-0.5 h-5 w-5 ${
                      alert.priority === 'high'
                        ? 'text-red-500'
                        : 'text-yellow-500'
                    }`}
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {alert.message}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {alert.priority === 'high'
                        ? 'Requires immediate action'
                        : 'Needs attention'}
                    </p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                View All Alerts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList>
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
            <TabsContent value="daily" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Daily Performance</h3>
                  <p className="text-sm text-muted-foreground">
                    Summary of today&apos;s activities
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">
                    {mockKPIs.jobsCompleted}
                  </span>
                  <span className="text-sm">Jobs Completed</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">
                    ${(mockKPIs.jobsCompleted * 250).toLocaleString()}
                  </span>
                  <span className="text-sm">Revenue</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">92%</span>
                  <span className="text-sm">Efficiency</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="weekly" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Weekly Performance</h3>
                  <p className="text-sm text-muted-foreground">
                    Summary of this week&apos;s activities
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">124</span>
                  <span className="text-sm">Jobs Completed</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">$31,000</span>
                  <span className="text-sm">Revenue</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">88%</span>
                  <span className="text-sm">Efficiency</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="monthly" className="space-y-4 mt-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Monthly Performance</h3>
                  <p className="text-sm text-muted-foreground">
                    Summary of this month&apos;s activities
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">482</span>
                  <span className="text-sm">Jobs Completed</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">$120,500</span>
                  <span className="text-sm">Revenue</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
                  <span className="text-2xl font-bold">91%</span>
                  <span className="text-sm">Efficiency</span>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
