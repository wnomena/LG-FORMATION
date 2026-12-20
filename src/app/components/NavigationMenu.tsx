import { Link, useLocation } from "react-router";
import {
  Briefcase,
  FileText,
  Activity,
  Truck,
  XCircle,
  Home,
  Gift,
  Percent,
  UserPlus,
  Wrench,
} from "lucide-react";
import { cn } from "./ui/utils";

const menuItems = [
  { icon: UserPlus, label: "Nouveau client", path: "/new-client" },
  { icon: Briefcase, label: "Fiche client", path: "/commercial" },
  { icon: Gift, label: "Gestes Commerciaux", path: "/commercial-gesture" },
  { icon: Percent, label: "Remises", path: "/discount" },
  { icon: FileText, label: "Gestion Factures", path: "/invoices" },
  { icon: Activity, label: "Suivi Activation", path: "/activation" },
  { icon: Wrench, label: "Suivi interventions", path: "/interventions" },
  { icon: Truck, label: "Déménagement", path: "/moving" },
  { icon: XCircle, label: "Résiliation", path: "/termination" },
  { icon: Home, label: "Moi", path: "/" },
];

export function NavigationMenu() {
  const location = useLocation();

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4">
      <h3 className="font-bold mb-4 px-2">Menu</h3>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}