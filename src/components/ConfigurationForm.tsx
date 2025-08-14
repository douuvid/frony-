import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, CheckCircle, AlertCircle } from "lucide-react";

interface ConfigurationFormProps {
  onComplete?: () => void;
  onCancel?: () => void;
  onFormChange?: () => void;
  onAuthError?: (platform: string, error: string) => void;
  isEditing?: boolean;
  initialData?: ConfigFormData;
}

interface ConfigFormData {
  platforms: {
    apec: { email: string; password: string; status?: "success" | "error" };
    hellowork: {
      email: string;
      password: string;
      status?: "success" | "error";
    };
    iquesta: { email: string; password: string; status?: "success" | "error" };
    alternance: {
      email: string;
      password: string;
      status?: "success" | "error";
    };
  };
  profile: {
    lastName: string;
    firstName: string;
    email: string;
    phone: string;
    cv: File | null;
    coverLetter: File | null;
  };
  criteria: {
    location: string;
    jobTitle: string;
    contractTypes: {
      cdi: boolean;
      cdd: boolean;
      internship: boolean;
      apprenticeship: boolean;
    };
    radius: string;
  };
}

const ConfigurationForm: React.FC<ConfigurationFormProps> = ({
  onComplete,
  onCancel,
  onFormChange,
  onAuthError,
  isEditing = false,
  initialData,
}) => {
  const [activeTab, setActiveTab] = useState("platforms");
  const [formData, setFormData] = useState<ConfigFormData>(
    initialData || {
      platforms: {
        apec: { email: "", password: "" },
        hellowork: { email: "", password: "" },
        iquesta: { email: "", password: "" },
        alternance: { email: "", password: "" },
      },
      profile: {
        lastName: "",
        firstName: "",
        email: "",
        phone: "",
        cv: null,
        coverLetter: null,
      },
      criteria: {
        location: "",
        jobTitle: "",
        contractTypes: {
          cdi: false,
          cdd: false,
          internship: false,
          apprenticeship: false,
        },
        radius: "25 km",
      },
    },
  );

  const handlePlatformChange = (
    platform: keyof ConfigFormData["platforms"],
    field: string,
    value: string,
  ) => {
    setFormData({
      ...formData,
      platforms: {
        ...formData.platforms,
        [platform]: {
          ...formData.platforms[platform],
          [field]: value,
          // Reset status when credentials change
          ...(field === "email" || field === "password"
            ? { status: undefined }
            : {}),
        },
      },
    });
    onFormChange?.();
  };

  const handleProfileChange = (
    field: keyof ConfigFormData["profile"],
    value: string | File | null,
  ) => {
    setFormData({
      ...formData,
      profile: {
        ...formData.profile,
        [field]: value,
      },
    });
    onFormChange?.();
  };

  const handleCriteriaChange = (
    field: keyof ConfigFormData["criteria"],
    value: string | boolean | object,
  ) => {
    setFormData({
      ...formData,
      criteria: {
        ...formData.criteria,
        [field]: value,
      },
    });
    onFormChange?.();
  };

  const handleContractTypeChange = (
    type: keyof ConfigFormData["criteria"]["contractTypes"],
    checked: boolean,
  ) => {
    setFormData({
      ...formData,
      criteria: {
        ...formData.criteria,
        contractTypes: {
          ...formData.criteria.contractTypes,
          [type]: checked,
        },
      },
    });
    onFormChange?.();
  };

  const handleFileUpload = (
    field: "cv" | "coverLetter",
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      handleProfileChange(field, e.target.files[0]);
    }
  };

  const handleTestCredentials = async (
    platform: keyof ConfigFormData["platforms"],
  ) => {
    const platformData = formData.platforms[platform];

    // Validate credentials are provided
    if (!platformData.email || !platformData.password) {
      onAuthError?.(platform.toUpperCase(), "Email et mot de passe requis");
      return;
    }

    // Set loading state
    setFormData({
      ...formData,
      platforms: {
        ...formData.platforms,
        [platform]: {
          ...formData.platforms[platform],
          status: undefined, // Clear previous status
        },
      },
    });

    // Simulate API call with delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate testing credentials with more realistic failure scenarios
    const success = Math.random() > 0.3; // 70% chance of success for demo
    const errorMessages = [
      "Identifiants incorrects",
      "Compte temporairement bloqué",
      "Service indisponible",
      "Connexion expirée",
    ];

    if (!success) {
      const errorMessage =
        errorMessages[Math.floor(Math.random() * errorMessages.length)];
      onAuthError?.(platform.toUpperCase(), errorMessage);
    }

    setFormData({
      ...formData,
      platforms: {
        ...formData.platforms,
        [platform]: {
          ...formData.platforms[platform],
          status: success ? "success" : "error",
        },
      },
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onComplete) {
      onComplete();
    }
  };

  const nextTab = () => {
    if (activeTab === "platforms") setActiveTab("profile");
    else if (activeTab === "profile") setActiveTab("criteria");
  };

  const prevTab = () => {
    if (activeTab === "criteria") setActiveTab("profile");
    else if (activeTab === "profile") setActiveTab("platforms");
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel p-6 rounded-3xl">
      <form onSubmit={handleFormSubmit}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-8 glass-panel border border-white/30">
            <TabsTrigger
              value="platforms"
              className="text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
            >
              1. Identifiants plateformes
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
            >
              2. Profil candidat
            </TabsTrigger>
            <TabsTrigger
              value="criteria"
              className="text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
            >
              3. Critères de recherche
            </TabsTrigger>
          </TabsList>

          {/* Platforms Tab */}
          <TabsContent value="platforms">
            <div className="glass-card p-6">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-glass mb-2">
                  Mes identifiants plateformes
                </h3>
                <p className="text-glass-muted">
                  Saisie unique - stockage sécurisé
                </p>
              </div>
              <div className="space-y-6">
                {/* APEC */}
                <div className="flex items-center space-x-4 p-4 glass-card">
                  <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center font-bold text-glass">
                    APEC
                  </div>
                  <Input
                    placeholder="Email"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.apec.email}
                    onChange={(e) =>
                      handlePlatformChange("apec", "email", e.target.value)
                    }
                  />
                  <Input
                    type="password"
                    placeholder="Mot de passe"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.apec.password}
                    onChange={(e) =>
                      handlePlatformChange("apec", "password", e.target.value)
                    }
                  />
                  <Button
                    type="button"
                    className="glass-button-primary"
                    onClick={() => handleTestCredentials("apec")}
                  >
                    Tester
                    {formData.platforms.apec.status === "success" && (
                      <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                    )}
                    {formData.platforms.apec.status === "error" && (
                      <AlertCircle className="ml-2 h-4 w-4 text-red-600" />
                    )}
                  </Button>
                </div>

                {/* HelloWork */}
                <div className="flex items-center space-x-4 p-4 glass-card">
                  <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center font-bold text-glass">
                    HW
                  </div>
                  <Input
                    placeholder="Email"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.hellowork.email}
                    onChange={(e) =>
                      handlePlatformChange("hellowork", "email", e.target.value)
                    }
                  />
                  <Input
                    type="password"
                    placeholder="Mot de passe"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.hellowork.password}
                    onChange={(e) =>
                      handlePlatformChange(
                        "hellowork",
                        "password",
                        e.target.value,
                      )
                    }
                  />
                  <Button
                    type="button"
                    className="glass-button-primary"
                    onClick={() => handleTestCredentials("hellowork")}
                  >
                    Tester
                    {formData.platforms.hellowork.status === "success" && (
                      <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                    )}
                    {formData.platforms.hellowork.status === "error" && (
                      <AlertCircle className="ml-2 h-4 w-4 text-red-600" />
                    )}
                  </Button>
                </div>

                {/* iQuesta */}
                <div className="flex items-center space-x-4 p-4 glass-card">
                  <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center font-bold text-glass">
                    IQ
                  </div>
                  <Input
                    placeholder="Email"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.iquesta.email}
                    onChange={(e) =>
                      handlePlatformChange("iquesta", "email", e.target.value)
                    }
                  />
                  <Input
                    type="password"
                    placeholder="Mot de passe"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.iquesta.password}
                    onChange={(e) =>
                      handlePlatformChange(
                        "iquesta",
                        "password",
                        e.target.value,
                      )
                    }
                  />
                  <Button
                    type="button"
                    className="glass-button-primary"
                    onClick={() => handleTestCredentials("iquesta")}
                  >
                    Tester
                    {formData.platforms.iquesta.status === "success" && (
                      <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                    )}
                    {formData.platforms.iquesta.status === "error" && (
                      <AlertCircle className="ml-2 h-4 w-4 text-red-600" />
                    )}
                  </Button>
                </div>

                {/* Alternance.gouv */}
                <div className="flex items-center space-x-4 p-4 glass-card">
                  <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center font-bold text-glass">
                    ALT
                  </div>
                  <Input
                    placeholder="Email"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.alternance.email}
                    onChange={(e) =>
                      handlePlatformChange(
                        "alternance",
                        "email",
                        e.target.value,
                      )
                    }
                  />
                  <Input
                    type="password"
                    placeholder="Mot de passe"
                    className="flex-1 glass-input text-glass placeholder:text-glass-muted"
                    value={formData.platforms.alternance.password}
                    onChange={(e) =>
                      handlePlatformChange(
                        "alternance",
                        "password",
                        e.target.value,
                      )
                    }
                  />
                  <Button
                    type="button"
                    className="glass-button-primary"
                    onClick={() => handleTestCredentials("alternance")}
                  >
                    Tester
                    {formData.platforms.alternance.status === "success" && (
                      <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                    )}
                    {formData.platforms.alternance.status === "error" && (
                      <AlertCircle className="ml-2 h-4 w-4 text-red-600" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <Button
                  type="button"
                  onClick={nextTab}
                  className="glass-button-primary text-gray-800"
                >
                  Suivant
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="glass-card p-6">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-glass mb-2">
                  Mon profil candidat
                </h3>
                <p className="text-glass-muted">
                  Infos personnelles utilisées pour iQuesta et Alternance.gouv
                </p>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-glass">
                      Nom
                    </Label>
                    <Input
                      id="lastName"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.profile.lastName}
                      onChange={(e) =>
                        handleProfileChange("lastName", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-glass">
                      Prénom
                    </Label>
                    <Input
                      id="firstName"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.profile.firstName}
                      onChange={(e) =>
                        handleProfileChange("firstName", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-glass">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.profile.email}
                      onChange={(e) =>
                        handleProfileChange("email", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-glass">
                      Téléphone
                    </Label>
                    <Input
                      id="phone"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.profile.phone}
                      onChange={(e) =>
                        handleProfileChange("phone", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cv" className="text-glass">
                      CV (PDF, max 5Mo)
                    </Label>
                    <div className="border-2 border-dashed border-white/30 rounded-md p-6 flex flex-col items-center justify-center glass-card hover:border-white/50 hover:bg-white/10 transition-all duration-300">
                      <input
                        type="file"
                        id="cv"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => handleFileUpload("cv", e)}
                      />
                      <label
                        htmlFor="cv"
                        className="cursor-pointer flex flex-col items-center hover:opacity-80 transition-opacity duration-300"
                      >
                        <Upload className="h-10 w-10 text-glass-muted mb-2" />
                        <span className="text-sm text-glass-muted">
                          {formData.profile.cv
                            ? formData.profile.cv.name
                            : "Glisser-déposer ou cliquer"}
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="coverLetter" className="text-glass">
                      Lettre de motivation (PDF, max 2Mo)
                    </Label>
                    <div className="border-2 border-dashed border-white/30 rounded-md p-6 flex flex-col items-center justify-center glass-card hover:border-white/50 hover:bg-white/10 transition-all duration-300">
                      <input
                        type="file"
                        id="coverLetter"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => handleFileUpload("coverLetter", e)}
                      />
                      <label
                        htmlFor="coverLetter"
                        className="cursor-pointer flex flex-col items-center hover:opacity-80 transition-opacity duration-300"
                      >
                        <Upload className="h-10 w-10 text-glass-muted mb-2" />
                        <span className="text-sm text-glass-muted">
                          {formData.profile.coverLetter
                            ? formData.profile.coverLetter.name
                            : "Glisser-déposer ou cliquer"}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <Button
                  type="button"
                  className="glass-button-primary"
                  onClick={prevTab}
                >
                  Précédent
                </Button>
                <Button
                  type="button"
                  className="glass-button-primary text-gray-800"
                  onClick={nextTab}
                >
                  Suivant
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Criteria Tab */}
          <TabsContent value="criteria">
            <div className="glass-card p-6">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-glass mb-2">
                  Mes critères de recherche
                </h3>
                <p className="text-glass-muted">
                  Critères appliqués sur TOUTES les plateformes
                </p>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-glass">
                      Ville/Région
                    </Label>
                    <Input
                      id="location"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.criteria.location}
                      onChange={(e) =>
                        handleCriteriaChange("location", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobTitle" className="text-glass">
                      Métier recherché
                    </Label>
                    <Input
                      id="jobTitle"
                      className="glass-input text-glass placeholder:text-glass-muted"
                      value={formData.criteria.jobTitle}
                      onChange={(e) =>
                        handleCriteriaChange("jobTitle", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-glass">
                    Types de contrat souhaités
                  </Label>
                  <div className="flex space-x-6">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cdi"
                        checked={formData.criteria.contractTypes.cdi}
                        onCheckedChange={(checked) =>
                          handleContractTypeChange("cdi", checked as boolean)
                        }
                      />
                      <Label
                        htmlFor="cdi"
                        className="cursor-pointer text-glass"
                      >
                        CDI
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="cdd"
                        checked={formData.criteria.contractTypes.cdd}
                        onCheckedChange={(checked) =>
                          handleContractTypeChange("cdd", checked as boolean)
                        }
                      />
                      <Label
                        htmlFor="cdd"
                        className="cursor-pointer text-glass"
                      >
                        CDD
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="internship"
                        checked={formData.criteria.contractTypes.internship}
                        onCheckedChange={(checked) =>
                          handleContractTypeChange(
                            "internship",
                            checked as boolean,
                          )
                        }
                      />
                      <Label
                        htmlFor="internship"
                        className="cursor-pointer text-glass"
                      >
                        Stage
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="apprenticeship"
                        checked={formData.criteria.contractTypes.apprenticeship}
                        onCheckedChange={(checked) =>
                          handleContractTypeChange(
                            "apprenticeship",
                            checked as boolean,
                          )
                        }
                      />
                      <Label
                        htmlFor="apprenticeship"
                        className="cursor-pointer text-glass"
                      >
                        Alternance
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="radius" className="text-glass">
                    Rayon de recherche
                  </Label>
                  <Select
                    value={formData.criteria.radius}
                    onValueChange={(value) =>
                      handleCriteriaChange("radius", value)
                    }
                  >
                    <SelectTrigger className="w-[200px] glass-input text-glass">
                      <SelectValue placeholder="Sélectionner un rayon" />
                    </SelectTrigger>
                    <SelectContent className="glass-panel border border-white/30 backdrop-blur-md">
                      <SelectItem
                        value="10 km"
                        className="text-glass hover:bg-white/20"
                      >
                        10 km
                      </SelectItem>
                      <SelectItem
                        value="25 km"
                        className="text-glass hover:bg-white/20"
                      >
                        25 km
                      </SelectItem>
                      <SelectItem
                        value="50 km"
                        className="text-glass hover:bg-white/20"
                      >
                        50 km
                      </SelectItem>
                      <SelectItem
                        value="100 km"
                        className="text-glass hover:bg-white/20"
                      >
                        100 km
                      </SelectItem>
                      <SelectItem
                        value="Toute la France"
                        className="text-glass hover:bg-white/20"
                      >
                        Toute la France
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <div className="flex gap-2">
                  <Button
                    type="button"
                    className="glass-button-primary"
                    onClick={prevTab}
                  >
                    Précédent
                  </Button>
                  {isEditing && onCancel && (
                    <Button
                      type="button"
                      variant="outline"
                      className="glass-button-primary"
                      onClick={onCancel}
                    >
                      Annuler
                    </Button>
                  )}
                </div>
                <Button type="submit" className="glass-button-primary">
                  {isEditing
                    ? "Sauvegarder les modifications"
                    : "Finaliser la configuration"}
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
};

export default ConfigurationForm;
