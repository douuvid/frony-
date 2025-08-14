import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  Bell,
  X,
} from "lucide-react";
import NavigationHeader from "@/components/NavigationHeader";
import JobList from "@/components/JobList";
import ConfigurationForm from "@/components/ConfigurationForm";

const Dashboard = () => {
  // State to track if this is the user's first visit
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  // State to track the active tab
  const [activeTab, setActiveTab] = useState<"todo" | "history" | "settings">(
    "todo",
  );
  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(new Date());
  // Error handling
  const [error, setError] = useState<string | null>(null);
  // Notifications
  const [notifications, setNotifications] = useState<
    Array<{
      id: string;
      type: "new_offers" | "sync_error" | "auth_error";
      message: string;
      timestamp: Date;
    }>
  >([]);
  // Settings state
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Mock data for job counts
  const pendingJobsCount = 7;
  const totalApplications = 47;

  // Mock data for jobs to process
  const pendingJobs = [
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
  ];

  // Mock data for application history
  const applicationHistory = [
    {
      id: "4",
      title: "Product Manager",
      company: "InnovateCorp",
      location: "Marseille",
      platform: "APEC",
      date: "28/07/2025 à 14:30",
      status: "applied" as const,
    },
    {
      id: "5",
      title: "UX Designer",
      company: "DesignStudio",
      location: "Bordeaux",
      platform: "HelloWork",
      date: "28/07/2025 à 10:15",
      status: "applied" as const,
    },
    {
      id: "6",
      title: "DevOps Engineer",
      company: "CloudTech",
      location: "Toulouse",
      platform: "iQuesta",
      date: "27/07/2025 à 16:45",
      status: "applied" as const,
    },
    {
      id: "7",
      title: "Stage Marketing Digital",
      company: "AgenceCom",
      location: "Nice",
      platform: "Alternance.gouv",
      date: "26/07/2025 à 09:30",
      status: "applied" as const,
    },
  ];

  // Simulate data synchronization
  const handleSync = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate finding new offers
      const newOffersCount = Math.floor(Math.random() * 5) + 1;
      if (newOffersCount > 0) {
        addNotification({
          type: "new_offers",
          message: `${newOffersCount} nouvelles offres disponibles !`,
        });
      }

      setLastSync(new Date());
    } catch (err) {
      const errorMessage =
        "Erreur lors de la synchronisation. Veuillez réessayer.";
      setError(errorMessage);
      addNotification({
        type: "sync_error",
        message: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Add notification helper
  const addNotification = (
    notification: Omit<(typeof notifications)[0], "id" | "timestamp">,
  ) => {
    const newNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setNotifications((prev) => [newNotification, ...prev.slice(0, 4)]); // Keep only 5 most recent
  };

  // Remove notification
  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Auto-sync every 5 minutes
  useEffect(() => {
    const interval = setInterval(
      () => {
        if (!isLoading) {
          handleSync();
        }
      },
      5 * 60 * 1000,
    );

    return () => clearInterval(interval);
  }, [isLoading]);

  const formatLastSync = (date: Date | null) => {
    if (!date) return "Jamais";
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "À l'instant";
    if (minutes < 60) return `Il y a ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Il y a ${hours}h`;
    return date.toLocaleDateString("fr-FR");
  };

  // If this is the user's first visit, show the configuration form
  if (isFirstVisit) {
    return (
      <div className="min-h-screen gradient-bg p-4 md:p-8">
        <div className="max-w-6xl mx-auto glass-panel rounded-3xl overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-6">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                JobAggregator
              </h1>
            </div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2 text-glass">
                Bienvenue ! Configuration initiale
              </h2>
              <p className="text-glass-muted">
                Configurez vos identifiants et préférences pour commencer à
                agréger vos offres d'emploi.
              </p>
            </div>
            <ConfigurationForm onComplete={() => setIsFirstVisit(false)} />
          </div>
        </div>
      </div>
    );
  }

  // Main dashboard view
  return (
    <div className="min-h-screen gradient-bg p-4 md:p-8">
      <div className="max-w-6xl mx-auto glass-panel rounded-3xl overflow-hidden">
        <div className="p-6">
          <NavigationHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            todoCount={pendingJobsCount}
          />

          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="mt-4 space-y-2">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    notification.type === "new_offers"
                      ? "bg-green-50/80 border-green-200/50 text-green-800"
                      : notification.type === "auth_error"
                        ? "bg-red-50/80 border-red-200/50 text-red-800"
                        : "bg-yellow-50/80 border-yellow-200/50 text-yellow-800"
                  } backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {notification.message}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeNotification(notification.id)}
                    className="h-6 w-6 p-0 hover:bg-white/20"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Sync Status Bar */}
          <div className="mt-4 mb-6 flex items-center justify-between glass-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                ) : error ? (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                )}
                <span className="text-sm text-glass-muted">
                  {isLoading
                    ? "Synchronisation en cours..."
                    : error
                      ? error
                      : `Dernière sync: ${formatLastSync(lastSync)}`}
                </span>
              </div>
              {activeTab === "todo" && (
                <Badge variant="secondary" className="badge-glass">
                  {pendingJobsCount} nouvelles offres
                </Badge>
              )}
              {activeTab === "history" && (
                <Badge variant="secondary" className="badge-glass">
                  {totalApplications} candidatures ce mois
                </Badge>
              )}
            </div>
            <Button
              onClick={handleSync}
              disabled={isLoading}
              size="sm"
              className="glass-button-primary"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Synchroniser
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
            <TabsContent value="todo">
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-glass">
                      Offres à traiter
                    </h2>
                    <p className="text-glass-muted mt-1">
                      {pendingJobsCount} offres nécessitent votre attention
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-glass-muted" />
                    <span className="text-sm text-glass-muted">
                      Triées par date de publication
                    </span>
                  </div>
                </div>

                {pendingJobsCount === 0 ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-glass mb-2">
                      Aucune offre en attente
                    </h3>
                    <p className="text-glass-muted">
                      Toutes vos offres ont été traitées. La prochaine
                      synchronisation aura lieu automatiquement.
                    </p>
                  </div>
                ) : (
                  <>
                    <JobList
                      jobs={pendingJobs}
                      type="pending"
                      onViewJob={(id) => {
                        console.log(`View job ${id}`);
                        // Simulate opening external link
                        window.open("#", "_blank");
                      }}
                      onQuickApply={(id) => {
                        console.log(`Quick apply to job ${id}`);
                        addNotification({
                          type: "new_offers",
                          message: "Candidature envoyée avec succès !",
                        });
                      }}
                      onCustomApply={(id) => {
                        console.log(`Custom apply to job ${id}`);
                        // Open customization modal or redirect
                      }}
                      onIgnoreType={(id, jobTitle) => {
                        console.log(`Ignore job type: ${jobTitle}`);
                        addNotification({
                          type: "new_offers",
                          message: `Les offres "${jobTitle}" seront masquées à l'avenir.`,
                        });
                      }}
                    />

                    <div className="mt-6 p-4 glass-card border-l-4 border-blue-400/50">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-glass mb-1">
                            Comment ça marche ?
                          </h4>
                          <p className="text-sm text-glass-muted">
                            Cliquez sur &quot;Voir l'offre&quot; pour être
                            redirigé vers le site de l'annonceur. À votre
                            retour, nous vous demanderons si vous avez postulé
                            pour mettre à jour votre historique.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </TabsContent>

            <TabsContent value="history">
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-glass">
                      Historique des candidatures
                    </h2>
                    <p className="text-glass-muted mt-1">
                      Toutes vos candidatures (automatiques et manuelles)
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-glass">
                      {totalApplications}
                    </div>
                    <div className="text-sm text-glass-muted">ce mois-ci</div>
                  </div>
                </div>

                {applicationHistory.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="h-12 w-12 text-glass-muted mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-glass mb-2">
                      Aucune candidature pour le moment
                    </h3>
                    <p className="text-glass-muted">
                      Vos candidatures apparaîtront ici une fois que vous aurez
                      commencé à postuler.
                    </p>
                  </div>
                ) : (
                  <>
                    <JobList
                      jobs={applicationHistory}
                      type="history"
                      onViewJob={(id) => {
                        console.log(`View history job ${id}`);
                        // Simulate opening external link
                        window.open("#", "_blank");
                      }}
                    />

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="glass-card p-4 text-center">
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          {Math.floor(totalApplications * 0.15)}
                        </div>
                        <div className="text-sm text-glass-muted">
                          Réponses positives
                        </div>
                      </div>
                      <div className="glass-card p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          {Math.floor(totalApplications * 0.25)}
                        </div>
                        <div className="text-sm text-glass-muted">
                          En attente
                        </div>
                      </div>
                      <div className="glass-card p-4 text-center">
                        <div className="text-2xl font-bold text-glass mb-1">
                          {Math.floor(totalApplications * 0.6)}
                        </div>
                        <div className="text-sm text-glass-muted">
                          Sans réponse
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <div className="glass-card p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-glass mb-2">
                    Paramètres de configuration
                  </h2>
                  <p className="text-glass-muted">
                    Modifiez vos identifiants, profil et critères de recherche
                  </p>
                </div>
                <ConfigurationForm
                  isEditing={true}
                  initialData={{
                    platforms: {
                      apec: {
                        email: "user@email.com",
                        password: "••••••••••",
                        status: "success",
                      },
                      hellowork: {
                        email: "user@email.com",
                        password: "••••••••••",
                        status: "success",
                      },
                      iquesta: {
                        email: "user@email.com",
                        password: "••••••••••",
                        status: "success",
                      },
                      alternance: {
                        email: "user@email.com",
                        password: "••••••••••",
                        status: "success",
                      },
                    },
                    profile: {
                      lastName: "Dupont",
                      firstName: "Jean",
                      email: "jean.dupont@email.com",
                      phone: "06.12.34.56.78",
                      cv: null,
                      coverLetter: null,
                    },
                    criteria: {
                      location: "Paris",
                      jobTitle: "Développeur Full Stack",
                      contractTypes: {
                        cdi: true,
                        cdd: false,
                        internship: true,
                        apprenticeship: false,
                      },
                      radius: "25 km",
                    },
                  }}
                  onComplete={() => {
                    console.log("Settings updated");
                    setHasUnsavedChanges(false);
                    addNotification({
                      type: "new_offers",
                      message: "Paramètres sauvegardés avec succès !",
                    });
                    setLastSync(new Date());
                  }}
                  onCancel={() => {
                    if (hasUnsavedChanges) {
                      if (
                        confirm(
                          "Vous avez des modifications non sauvegardées. Voulez-vous vraiment annuler ?",
                        )
                      ) {
                        setActiveTab("todo");
                        setHasUnsavedChanges(false);
                      }
                    } else {
                      setActiveTab("todo");
                    }
                  }}
                  onFormChange={() => {
                    setHasUnsavedChanges(true);
                  }}
                  onAuthError={(platform: string, error: string) => {
                    addNotification({
                      type: "auth_error",
                      message: `Erreur d'authentification ${platform}: ${error}`,
                    });
                  }}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
