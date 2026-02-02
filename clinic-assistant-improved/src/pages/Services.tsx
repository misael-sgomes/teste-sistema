import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Clock, DollarSign } from "lucide-react";

const services = [
  {
    id: 1,
    name: "General Consultation",
    duration: "30 min",
    price: "R$ 150,00",
    description: "Standard medical consultation",
  },
  {
    id: 2,
    name: "Follow-up Visit",
    duration: "20 min",
    price: "R$ 100,00",
    description: "Follow-up appointment for existing patients",
  },
  {
    id: 3,
    name: "Complete Check-up",
    duration: "60 min",
    price: "R$ 350,00",
    description: "Comprehensive health examination",
  },
  {
    id: 4,
    name: "Specialist Consultation",
    duration: "45 min",
    price: "R$ 250,00",
    description: "Consultation with specialist doctor",
  },
];

export default function Services() {
  return (
    <DashboardLayout
      title="Services"
      description="Manage the services offered by your clinic."
    >
      {/* Actions Bar */}
      <div className="mb-6 flex justify-end">
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      {/* Services Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.id} className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{service.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <DollarSign className="h-4 w-4" />
                  <span>{service.price}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
