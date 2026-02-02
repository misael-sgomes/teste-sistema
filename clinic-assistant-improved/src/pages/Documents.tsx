import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Search, FileText, Image, File, Download } from "lucide-react";

const documents = [
  {
    id: 1,
    name: "Lab Results - Maria Silva",
    type: "pdf",
    patient: "Maria Silva",
    uploadedAt: "2025-01-07",
    size: "245 KB",
  },
  {
    id: 2,
    name: "X-Ray Scan",
    type: "image",
    patient: "João Santos",
    uploadedAt: "2025-01-06",
    size: "1.2 MB",
  },
  {
    id: 3,
    name: "Medical Report",
    type: "pdf",
    patient: "Ana Costa",
    uploadedAt: "2025-01-05",
    size: "156 KB",
  },
  {
    id: 4,
    name: "Prescription",
    type: "pdf",
    patient: "Pedro Lima",
    uploadedAt: "2025-01-04",
    size: "89 KB",
  },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return FileText;
    case "image":
      return Image;
    default:
      return File;
  }
};

export default function Documents() {
  return (
    <DashboardLayout
      title="Documents"
      description="Upload and manage patient documents."
    >
      {/* Actions Bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="pl-9"
          />
        </div>
        <Button className="gap-2">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      </div>

      {/* Documents List */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Recent Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documents.map((doc) => {
              const FileIcon = getFileIcon(doc.type);
              return (
                <div
                  key={doc.id}
                  className="flex items-center justify-between rounded-lg border bg-card px-4 py-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <FileIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {doc.patient} • {doc.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      {doc.uploadedAt}
                    </span>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
