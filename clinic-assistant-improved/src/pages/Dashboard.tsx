import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CalendarDays, FileText, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Patients",
    value: "248",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Today's Appointments",
    value: "12",
    change: "3 pending",
    changeType: "neutral" as const,
    icon: CalendarDays,
  },
  {
    title: "Documents",
    value: "1,429",
    change: "+8%",
    changeType: "positive" as const,
    icon: FileText,
  },
  {
    title: "This Month",
    value: "89",
    change: "appointments",
    changeType: "neutral" as const,
    icon: TrendingUp,
  },
];

const upcomingAppointments = [
  { patient: "Maria Silva", time: "09:00", type: "Consultation" },
  { patient: "João Santos", time: "10:30", type: "Follow-up" },
  { patient: "Ana Costa", time: "11:00", type: "New Patient" },
  { patient: "Pedro Lima", time: "14:00", type: "Check-up" },
];

export default function Dashboard() {
  return (
    <DashboardLayout
      title="Dashboard"
      description="Welcome back! Here's an overview of your clinic."
    >
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p
                className={`mt-1 text-xs ${
                  stat.changeType === "positive"
                    ? "text-accent"
                    : "text-muted-foreground"
                }`}
              >
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Today's Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((apt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <span className="text-sm font-semibold text-primary">
                        {apt.patient
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{apt.patient}</p>
                      <p className="text-sm text-muted-foreground">{apt.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">{apt.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <button className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-4 text-left transition-colors hover:bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">New Patient</p>
                <p className="text-sm text-muted-foreground">Register patient</p>
              </div>
            </button>
            <button className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-4 text-left transition-colors hover:bg-primary/10">
              <CalendarDays className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">Schedule</p>
                <p className="text-sm text-muted-foreground">Book appointment</p>
              </div>
            </button>
            <button className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-4 text-left transition-colors hover:bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">Upload</p>
                <p className="text-sm text-muted-foreground">Add documents</p>
              </div>
            </button>
            <button className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-4 text-left transition-colors hover:bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">Reports</p>
                <p className="text-sm text-muted-foreground">View analytics</p>
              </div>
            </button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
