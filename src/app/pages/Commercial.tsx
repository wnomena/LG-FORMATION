import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { getClientStatus, mockClients } from "../data/mockData";
import { Badge } from "../components/ui/badge";

export function Commercial() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClients = mockClients.filter((client) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      client.clientNumber.toLowerCase().includes(q) ||
      client.firstName.toLowerCase().includes(q) ||
      client.lastName.toLowerCase().includes(q) ||
      `${client.firstName} ${client.lastName}`.toLowerCase().includes(q) ||
      client.email.toLowerCase().includes(q) ||
      client.phone.replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
      client.address.toLowerCase().includes(q)
    );
  });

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
            <h1 className="text-xl font-bold">Service Commercial</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Liste des clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Rechercher par nom, numéro client, email, téléphone ou adresse..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {filteredClients.length === 0 && (
              <p className="text-center text-gray-500 py-6">Aucun client trouvé pour "{searchQuery}"</p>
            )}

            <div className="space-y-2">
              {filteredClients.map((client) => (
                <Link
                  key={client.id}
                  to={`/client/${client.id}`}
                  className="block p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">
                          {client.firstName} {client.lastName}
                        </p>
                        <Badge
                          variant={
                            getClientStatus(client.status_id).status === "actif"
                              ? "default"
                              : getClientStatus(client.status_id).status === "suspendu"
                              ? "destructive"
                              : "outline"
                          }
                        >
                          {getClientStatus(client.status_id).status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{client.email}</p>
                      <p className="text-sm text-gray-600">{client.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{client.contractType}</p>
                      <p className="text-xs text-gray-500">N° {client.clientNumber}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
