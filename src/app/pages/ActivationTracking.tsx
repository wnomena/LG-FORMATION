import { Link } from "react-router";
import { ArrowLeft, Calendar, User, MapPin, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { mockActivations, mockClients } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { useState } from "react";

type StatusFilter = "toutes" | "planifiée" | "en cours" | "terminée" | "annulée";

const STATUS_COLORS: Record<string, string> = {
  "planifiée": "bg-blue-100 text-blue-700 border-blue-200",
  "en cours": "bg-orange-100 text-orange-700 border-orange-200",
  "terminée": "bg-green-100 text-green-700 border-green-200",
  "annulée": "bg-red-100 text-red-700 border-red-200",
};

export function ActivationTracking() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("toutes");

  const filtered = mockActivations.filter((activation) => {
    const client = mockClients.find((c) => c.id === activation.clientId);
    const q = searchQuery.toLowerCase();

    const matchesSearch =
      !q ||
      activation.serviceType.toLowerCase().includes(q) ||
      (client &&
        (client.firstName.toLowerCase().includes(q) ||
          client.lastName.toLowerCase().includes(q) ||
          client.clientNumber.toLowerCase().includes(q) ||
          `${client.firstName} ${client.lastName}`.toLowerCase().includes(q)));

    const matchesStatus =
      statusFilter === "toutes" || activation.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusTabs: StatusFilter[] = ["toutes", "planifiée", "en cours", "terminée", "annulée"];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Suivi d'Activation</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Search + Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Rechercher par client, numéro ou type de service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
        </div>

        {/* Status tabs */}
        <div className="flex flex-wrap gap-2">
          {statusTabs.map((tab) => {
            const count =
              tab === "toutes"
                ? mockActivations.length
                : mockActivations.filter((a) => a.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all capitalize ${
                  statusFilter === tab
                    ? tab === "toutes"
                      ? "bg-gray-800 text-white border-gray-800"
                      : STATUS_COLORS[tab] + " border"
                    : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
              >
                {tab} <span className="ml-1 opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center text-gray-500">
              Aucune activation trouvée pour ces critères.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((activation) => {
              const client = mockClients.find((c) => c.id === activation.clientId);
              return (
                <Card key={activation.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-5">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-semibold text-base">{activation.serviceType}</p>
                        {client && (
                          <p className="text-sm text-gray-500 mt-0.5">
                            {client.firstName} {client.lastName}
                          </p>
                        )}
                        {client && (
                          <p className="text-xs text-gray-400">{client.clientNumber}</p>
                        )}
                      </div>
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${
                          STATUS_COLORS[activation.status] ?? "bg-gray-100 text-gray-600 border-gray-200"
                        }`}
                      >
                        {activation.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
                        <span>
                          Demande :{" "}
                          {new Date(activation.requestDate).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
                        <span>
                          Planifié :{" "}
                          {new Date(activation.scheduledDate).toLocaleDateString("fr-FR")}
                        </span>
                      </div>
                      {activation.technician && (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400 shrink-0" />
                          <span>{activation.technician}</span>
                        </div>
                      )}
                      {client && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                          <span>
                            {client.address}, {client.city}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <Link to={`/client/${activation.clientId}`}>
                        <Button variant="outline" size="sm" className="w-full">
                          Voir la fiche client
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <p className="text-sm text-gray-400 text-center">
          {filtered.length} activation{filtered.length > 1 ? "s" : ""} affichée{filtered.length > 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}
