import { Link } from "react-router";
import { ArrowLeft, CalendarClock, Search, User, Wrench } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  mockClients,
  mockClientInterventions,
  type InterventionType,
} from "../data/mockData";

const TYPE_LABELS: Record<InterventionType, string> = {
  activation: "Activation",
  depannage: "Dépannage",
  demenagement: "Déménagement",
  maintenance: "Maintenance",
};

function getSortDate(intervention: (typeof mockClientInterventions)[number]): string {
  return intervention.completedAt ?? intervention.scheduledDate ?? intervention.createdAt;
}

function formatDate(value: string | null): string {
  if (!value) return "Non renseignée";
  return new Date(value).toLocaleString("fr-FR", {
    dateStyle: "medium",
    ...(value.includes("T") || value.includes(" ") ? { timeStyle: "short" as const } : {}),
  });
}

export function InterventionTracking() {
  const [clientIdQuery, setClientIdQuery] = useState("");
  const normalizedClientId = clientIdQuery.trim();

  const filteredInterventions = mockClientInterventions
    .filter(
      (intervention) =>
        intervention.status === "terminée" &&
        Boolean(intervention.comment.trim()) &&
        (!normalizedClientId || intervention.clientId === normalizedClientId),
    )
    .sort(
      (left, right) =>
        new Date(getSortDate(right)).getTime() - new Date(getSortDate(left)).getTime(),
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Suivi des interventions terminées</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            aria-label="Filtrer par identifiant client"
            inputMode="search"
            placeholder="ID du client, ex. 1"
            value={clientIdQuery}
            onChange={(event) => setClientIdQuery(event.target.value)}
            className="bg-white pl-10"
          />
        </div>

        {filteredInterventions.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center text-gray-500">
              Aucune intervention terminée avec commentaire trouvée pour cet ID client.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredInterventions.map((intervention) => {
              const client = mockClients.find((item) => item.id === intervention.clientId);

              return (
                <Card key={intervention.id}>
                  <CardContent className="pt-5">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                        <div className="min-w-0">
                          <p className="font-semibold">{TYPE_LABELS[intervention.interventionType]}</p>
                          {client ? (
                            <Link
                              to={`/client/${client.id}`}
                              className="text-sm text-gray-500 hover:text-blue-700"
                            >
                              {client.firstName} {client.lastName}
                            </Link>
                          ) : (
                            <p className="text-sm text-gray-500">Client inconnu</p>
                          )}
                          <p className="text-xs text-gray-400">ID client : {intervention.clientId}</p>
                        </div>
                      </div>
                      <span
                        className="shrink-0 rounded-full border border-green-200 bg-green-100 px-2.5 py-1 text-xs font-medium capitalize text-green-700"
                      >
                        {intervention.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      {intervention.scheduledDate && (
                        <div className="flex items-start gap-2">
                          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                          <span>Prévue : {formatDate(intervention.scheduledDate)}</span>
                        </div>
                      )}
                      {intervention.completedAt && (
                        <div className="flex items-start gap-2">
                          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                          <span>Terminée : {formatDate(intervention.completedAt)}</span>
                        </div>
                      )}
                      {intervention.technician && (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 shrink-0 text-gray-400" />
                          <span>{intervention.technician}</span>
                        </div>
                      )}
                      {intervention.postInterventionStatus && (
                        <p className={intervention.postInterventionStatus === "ok" ? "text-green-700" : "text-red-700"}>
                          Résultat : {intervention.postInterventionStatus === "ok" ? "Conforme" : "Non conforme"}
                        </p>
                      )}
                    </div>

                    <p className="mt-4 border-t pt-3 text-sm text-gray-600">
                      {intervention.comment}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <p className="text-center text-sm text-gray-400">
          {filteredInterventions.length} intervention{filteredInterventions.length === 1 ? "" : "s"} affichée{filteredInterventions.length === 1 ? "" : "s"}
        </p>
      </main>
    </div>
  );
}