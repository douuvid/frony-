import React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface NavigationHeaderProps {
  activeTab?: "todo" | "history" | "settings";
  todoCount?: number;
  onTabChange?: (tab: "todo" | "history" | "settings") => void;
}

const NavigationHeader = ({
  activeTab = "todo",
  todoCount = 7,
  onTabChange = () => {},
}: NavigationHeaderProps) => {
  return (
    <div className="w-full nav-glass py-4 px-6 flex justify-between items-center">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          JobAggregator
        </h1>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) =>
          onTabChange(value as "todo" | "history" | "settings")
        }
      >
        <TabsList className="glass-panel border border-white/30">
          <TabsTrigger
            value="todo"
            className="flex items-center gap-2 text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
          >
            À traiter
            {todoCount > 0 && (
              <Badge
                variant="secondary"
                className="badge-glass text-xs rounded-full h-5 w-5 flex items-center justify-center p-0"
              >
                {todoCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
          >
            Historique
          </TabsTrigger>
          <TabsTrigger
            value="settings"
            className="text-glass hover:bg-white/20 data-[state=active]:bg-white/30 data-[state=active]:text-gray-800 transition-all duration-300"
          >
            Paramètres
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default NavigationHeader;
