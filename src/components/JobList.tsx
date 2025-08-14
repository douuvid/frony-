import React, { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ChevronDown, Send, Settings, EyeOff } from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  platform: string;
  date: string;
  status?: "action" | "applied" | "ignored" | "saved";
  logoUrl?: string;
}

interface JobListProps {
  jobs?: Job[];
  type?: "pending" | "history";
  onViewJob?: (jobId: string) => void;
  onQuickApply?: (jobId: string) => void;
  onCustomApply?: (jobId: string) => void;
  onIgnoreType?: (jobId: string, jobTitle: string) => void;
}

const JobList = ({
  jobs = [
    {
      id: "1",
      title: "Développeur Full Stack",
      company: "TechCorp",
      location: "Paris",
      platform: "APEC",
      date: "Il y a 2h",
      status: "action" as const,
    },
    {
      id: "2",
      title: "Chef de Projet Digital",
      company: "StartupXYZ",
      location: "Lyon",
      platform: "HelloWork",
      date: "Il y a 4h",
      status: "action" as const,
    },
    {
      id: "3",
      title: "Alternance Data Analyst",
      company: "BigTech",
      location: "Remote",
      platform: "Alternance.gouv",
      date: "Il y a 1j",
      status: "action" as const,
    },
  ],
  type = "pending",
  onViewJob = () => {},
  onQuickApply = () => {},
  onCustomApply = () => {},
  onIgnoreType = () => {},
}: JobListProps) => {
  const [expandedActions, setExpandedActions] = useState<string | null>(null);
  const getPlatformLogo = (platform: string) => {
    const logos: Record<string, string> = {
      APEC: "A",
      HelloWork: "HW",
      iQuesta: "IQ",
      "Alternance.gouv": "ALT",
    };

    return logos[platform] || platform.substring(0, 2).toUpperCase();
  };

  const getStatusBadgeVariant = (status?: string) => {
    switch (status) {
      case "action":
        return "outline";
      case "applied":
        return "secondary";
      case "ignored":
        return "destructive";
      case "saved":
        return "default";
      default:
        return "outline";
    }
  };

  const getStatusText = (status?: string) => {
    switch (status) {
      case "action":
        return "Action requise";
      case "applied":
        return "Candidature envoyée";
      case "ignored":
        return "Ignorée";
      case "saved":
        return "Sauvegardée";
      default:
        return "";
    }
  };

  return (
    <div className="w-full">
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="glass-card overflow-hidden">
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-glass">
                    {job.title}
                  </h3>
                  <p className="text-glass-muted">
                    {job.company} - {job.location}
                  </p>
                  <div className="text-sm text-glass-muted mt-1">
                    {job.platform} • {job.date}
                  </div>
                </div>

                {type === "pending" ? (
                  <div className="flex items-center gap-3">
                    {job.status && (
                      <Badge
                        variant={getStatusBadgeVariant(job.status)}
                        className="badge-glass"
                      >
                        {getStatusText(job.status)}
                      </Badge>
                    )}
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => onViewJob(job.id)}
                        className="glass-button-primary"
                      >
                        Voir l'offre
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button className="glass-button px-3" size="sm">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                          <DropdownMenuItem
                            onClick={() => onQuickApply(job.id)}
                            className="cursor-pointer"
                          >
                            <Send className="mr-2 h-4 w-4" />
                            Postuler avec un seul clic
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onCustomApply(job.id)}
                            className="cursor-pointer"
                          >
                            <Settings className="mr-2 h-4 w-4" />
                            Personnaliser la candidature
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onIgnoreType(job.id, job.title)}
                            className="cursor-pointer text-red-600"
                          >
                            <EyeOff className="mr-2 h-4 w-4" />
                            Ignorer ce type d'offre
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center w-12 h-12 glass-card font-semibold text-glass">
                    {getPlatformLogo(job.platform)}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobList;
