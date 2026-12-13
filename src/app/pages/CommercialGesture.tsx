import { Link, useSearchParams } from "react-router";
import { ArrowLeft, Search, Gift } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useEffect, useState } from "react";
import { getClientStatus, mockClients } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { getInvoicePaymentBlockMessage } from "../utils/billing";

export function CommercialGesture() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<typeof mockClients[0] | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [formData, setFormData] = useState({
    gestureType: "",
    amount: "",
    reason: "",
    description: "",
  });
  const [searchParams] = useSearchParams();
  const clientQueryFromUrl =
    searchParams.get("clientNumber") ||
    searchParams.get("numeroClient") ||
    searchParams.get("client") ||
    searchParams.get("query");
  const hasClientQuery = Boolean(clientQueryFromUrl && clientQueryFromUrl.trim());

  const findClientByQuery = (value: string) => {
    const query = value.toLowerCase().trim();
    if (!query) return null;

    return (
      mockClients.find(
        (c) =>
          c.clientNumber.toLowerCase().includes(query) ||
          c.id.toLowerCase() === query ||
          c.firstName.toLowerCase().includes(query) ||
          c.lastName.toLowerCase().includes(query) ||
          `${c.firstName} ${c.lastName}`.toLowerCase().includes(query)
      ) ?? null
    );
  };

  useEffect(() => {
    if (!clientQueryFromUrl) {
      setSearchQuery("");
      setSelectedClient(null);
      return;
    }

    const normalizedQuery = clientQueryFromUrl.trim();
    setSearchQuery(normalizedQuery);
    setSelectedClient(findClientByQuery(normalizedQuery));
    setShowSuggestions(false);
  }, [clientQueryFromUrl]);

  const handleSearch = () => {
    const client = findClientByQuery(searchQuery);
    setSelectedClient(client);
    setShowSuggestions(false);
  };

  const filteredClients = searchQuery.trim()
    ? mockClients.filter((c) => {
        const query = searchQuery.toLowerCase();
        return (
          c.clientNumber.toLowerCase().includes(query) ||
          c.id.toLowerCase().includes(query) ||
          c.firstName.toLowerCase().includes(query) ||
          c.lastName.toLowerCase().includes(query) ||
          `${c.firstName} ${c.lastName}`.toLowerCase().includes(query)
        );
      })
    : [];

  const selectClient = (client: typeof mockClients[0]) => {
    setSelectedClient(client);
    setSearchQuery(client.clientNumber);
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) {
      alert("Veuillez sélectionner un client");
      return;
    }
    const paymentBlockMessage = getInvoicePaymentBlockMessage(selectedClient);
    if (paymentBlockMessage) {
      window.alert(paymentBlockMessage);
      return;
    }
    alert(`Geste commercial enregistré pour ${selectedClient.firstName} ${selectedClient.lastName}`);
    // Reset form
    setFormData({
      gestureType: "",
      amount: "",
      reason: "",
      description: "",
    });
    setSelectedClient(null);
    setSearchQuery("");
  };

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
            <h1 className="text-xl font-bold">Gestes Commerciaux</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Client */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Rechercher un client</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Rechercher par numéro (ex: CLI001234), nom (ex: Martin), ou ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    disabled={hasClientQuery}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleSearch();
                      }
                    }}
                    onFocus={() => !hasClientQuery && setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  />
                </div>
                {showSuggestions && filteredClients.length > 0 && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                    {filteredClients.map((client) => (
                      <div
                        key={client.id}
                        className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                        onClick={() => selectClient(client)}
                      >
                        {client.firstName} {client.lastName} - {client.clientNumber}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Button onClick={handleSearch} disabled={hasClientQuery}>
                <Search className="h-4 w-4 mr-2" />
                Rechercher
              </Button>
            </div>

            {/* Client Info */}
            {selectedClient && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-lg">
                        {selectedClient.firstName} {selectedClient.lastName}
                      </p>
                      <Badge
                        variant={
                          getClientStatus(selectedClient.status_id).status === "actif"
                            ? "default"
                            : getClientStatus(selectedClient.status_id).status === "suspendu"
                            ? "destructive"
                            : "outline"
                        }
                      >
                        {getClientStatus(selectedClient.status_id).status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700">
                      N° Client: {selectedClient.clientNumber}
                    </p>
                    <p className="text-sm text-gray-700">{selectedClient.email}</p>
                    <p className="text-sm text-gray-700">{selectedClient.phone}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Contrat</p>
                    <p className="font-medium">{selectedClient.contractType}</p>
                  </div>
                </div>
              </div>
            )}

            {searchQuery && !selectedClient && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-center">
                <p className="text-red-800">Aucun client trouvé</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Gesture Form */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-blue-600" />
              <CardTitle>Ajouter un geste commercial</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="gestureType">Type de geste commercial *</Label>
                <Select
                  value={formData.gestureType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, gestureType: value })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reduction">Réduction tarifaire</SelectItem>
                    <SelectItem value="avoir">Avoir sur facture</SelectItem>
                    <SelectItem value="mois-offert">Mois offert</SelectItem>
                    <SelectItem value="remise-ponctuelle">Remise ponctuelle</SelectItem>
                    <SelectItem value="equipement-gratuit">Équipement gratuit</SelectItem>
                    <SelectItem value="upgrade">Upgrade gratuit</SelectItem>
                    <SelectItem value="frais-annules">Frais annulés</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Montant du geste (€)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="49.99"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Raison du geste commercial *</Label>
                <Textarea
                  id="reason"
                  placeholder="Expliquez la raison de ce geste commercial (obligatoire)..."
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData({ ...formData, reason: e.target.value })
                  }
                  rows={3}
                  required
                />
                <p className="text-xs text-gray-500">
                  Exemple: Compensation pour interruption de service, fidélisation client, etc.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description complémentaire</Label>
                <Textarea
                  id="description"
                  placeholder="Informations supplémentaires..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={2}
                />
              </div>

              {!selectedClient && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Veuillez d'abord rechercher et sélectionner un client
                  </p>
                </div>
              )}

              {selectedClient && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    ✓ Client sélectionné: {selectedClient.firstName}{" "}
                    {selectedClient.lastName} (N° {selectedClient.clientNumber})
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={!selectedClient}
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Enregistrer le geste
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={hasClientQuery}
                  onClick={() => {
                    setFormData({
                      gestureType: "",
                      amount: "",
                      reason: "",
                      description: "",
                    });
                    setSelectedClient(null);
                    setSearchQuery("");
                  }}
                >
                  Réinitialiser
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}