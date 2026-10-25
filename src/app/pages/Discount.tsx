import { Link, useSearchParams } from "react-router";
import { ArrowLeft, Search, Percent, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { useState } from "react";
import { mockClients } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { getInvoicePaymentBlockMessage } from "../utils/billing";

type DiscountOption = {
  id: string;
  label: string;
  amount: number;
  validity: number;
};

type OfferDiscounts = {
  [offerKey: string]: DiscountOption[];
};

const OFFER_DISCOUNTS: OfferDiscounts = {
  "Fibre Pro": [
    { id: "fidel", label: "Remise fidélisation", amount: 5, validity: 6 },
    { id: "promo", label: "Remise promotionnelle", amount: 10, validity: 12 },
    { id: "excep", label: "Remise exceptionnelle", amount: 20, validity: 6 },
  ],
  "Fibre Perso": [
    { id: "fidel", label: "Remise fidélisation", amount: 5, validity: 6 },
    { id: "promo", label: "Remise promotionnelle", amount: 10, validity: 12 },
    { id: "excep", label: "Remise exceptionnelle", amount: 20, validity: 6 },
  ],
  "ADSL": [
    { id: "fidel", label: "Remise fidélisation", amount: 5, validity: 12 },
    { id: "promo", label: "Remise promotionnelle", amount: 10, validity: 6 },
    { id: "excep", label: "Remise exceptionnelle", amount: 20, validity: 12 },
  ],
};

function getOfferKey(contractType: string): string {
  if (contractType.includes("Pro")) return "Fibre Pro";
  if (contractType.includes("Perso")) return "Fibre Perso";
  if (contractType.includes("ADSL")) return "ADSL";
  return contractType;
}

export function Discount() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<typeof mockClients[0] | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<DiscountOption | null>(null);
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const params = useSearchParams()

  const filteredClients = searchQuery.trim()
    ? mockClients.filter((c) => {
        const q = searchQuery.toLowerCase();
        return (
          c.clientNumber.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.firstName.toLowerCase().includes(q) ||
          c.lastName.toLowerCase().includes(q) ||
          `${c.firstName} ${c.lastName}`.toLowerCase().includes(q)
        );
      })
    : [];

  const selectClient = (client: typeof mockClients[0]) => {
    setSelectedClient(client);
    setSearchQuery(`${client.firstName} ${client.lastName} — ${client.clientNumber}`);
    setShowSuggestions(false);
    setSelectedDiscount(null);
  };

  const handleSearch = () => {
    if (filteredClients.length === 1) {
      selectClient(filteredClients[0]);
    }
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return;
    const paymentBlockMessage = getInvoicePaymentBlockMessage(selectedClient);
    if (paymentBlockMessage) {
      window.alert(paymentBlockMessage);
      return;
    }
    if (!selectedDiscount) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedClient(null);
    setSearchQuery("");
    setSelectedDiscount(null);
    setReason("");
    setSubmitted(false);
  };

  const offerDiscounts = selectedClient
    ? OFFER_DISCOUNTS[getOfferKey(selectedClient.contractType)] ?? []
    : [];

  const isFormValid = !!selectedClient && !!selectedDiscount;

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
            <h1 className="text-xl font-bold">Gestion des Remises</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Success state */}
        {submitted && selectedClient && selectedDiscount && (
          <Card className="border-green-300 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
                <div>
                  <p className="font-semibold text-green-800 text-lg">Remise enregistrée avec succès</p>
                  <p className="text-sm text-green-700 mt-1">
                    <strong>{selectedDiscount.label}</strong> de{" "}
                    <strong>{selectedDiscount.amount} €/mois</strong> pendant{" "}
                    <strong>{selectedDiscount.validity} mois</strong> pour{" "}
                    <strong>{selectedClient.firstName} {selectedClient.lastName}</strong>
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    Économie totale : <strong>{selectedDiscount.amount * selectedDiscount.validity} €</strong>
                  </p>
                </div>
                <Button onClick={handleReset} className="mt-2">
                  Nouvelle remise
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {!submitted && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1 — Recherche client */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                  Rechercher un client
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="relative">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        type="text"
                        placeholder="Numéro client, nom, prénom..."
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setSelectedClient(null);
                          setShowSuggestions(true);
                        }}
                        className="pl-10"
                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleSearch())}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      />
                    </div>
                    <Button type="button" onClick={handleSearch}>Rechercher</Button>
                  </div>

                  {showSuggestions && filteredClients.length > 0 && (
                    <div className="absolute z-20 mt-1 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto">
                      {filteredClients.map((client) => (
                        <button
                          key={client.id}
                          type="button"
                          className="w-full text-left px-4 py-2.5 hover:bg-gray-50 border-b last:border-0 text-sm"
                          onClick={() => selectClient(client)}
                        >
                          <span className="font-medium">{client.firstName} {client.lastName}</span>
                          <span className="text-gray-400 ml-2">{client.clientNumber}</span>
                          <span className="text-gray-400 ml-2">— {client.contractType}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {selectedClient && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{selectedClient.firstName} {selectedClient.lastName}</p>
                        <Badge variant={selectedClient.status === "actif" ? "default" : selectedClient.status === "suspendu" ? "destructive" : "outline"}>
                          {selectedClient.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">N° {selectedClient.clientNumber}</p>
                      <p className="text-sm text-gray-600">{selectedClient.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Offre</p>
                      <p className="font-semibold text-sm">{selectedClient.contractType}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{selectedClient.offerPrice} €/mois</p>
                    </div>
                  </div>
                )}

                {searchQuery && !selectedClient && filteredClients.length === 0 && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">
                    Aucun client trouvé pour cette recherche.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Step 2 — Choix de la remise */}
            {selectedClient && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                    Choisir la remise
                    <span className="text-sm text-gray-500 font-normal ml-1">— Offre {getOfferKey(selectedClient.contractType)}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {offerDiscounts.map((discount) => {
                      const active = selectedDiscount?.id === discount.id;
                      return (
                        <button
                          key={discount.id}
                          type="button"
                          onClick={() => setSelectedDiscount(discount)}
                          className={`relative rounded-xl border-2 p-4 text-left transition-all focus:outline-none ${
                            active
                              ? "border-purple-600 bg-purple-50"
                              : "border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50"
                          }`}
                        >
                          {active && (
                            <span className="absolute top-2 right-2">
                              <CheckCircle2 className="h-4 w-4 text-purple-600" />
                            </span>
                          )}
                          <p className="text-sm text-gray-600 mb-2">{discount.label}</p>
                          <p className={`text-2xl font-bold ${active ? "text-purple-700" : "text-gray-800"}`}>
                            {discount.amount} €
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">par mois</p>
                          <div className={`mt-3 pt-3 border-t ${active ? "border-purple-200" : "border-gray-100"}`}>
                            <p className={`text-xs font-medium ${active ? "text-purple-600" : "text-gray-500"}`}>
                              Durée : {discount.validity} mois
                            </p>
                            <p className={`text-xs ${active ? "text-purple-500" : "text-gray-400"}`}>
                              = {discount.amount * discount.validity} € d&apos;économie
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3 — Commentaire */}
            {selectedDiscount && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                    Motif (optionnel)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Commentaire</Label>
                    <Textarea
                      id="reason"
                      placeholder="Fidélisation, compensation panne, offre promotionnelle..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                type="submit"
                className="flex-1"
                disabled={!isFormValid}
              >
                <Percent className="h-4 w-4 mr-2" />
                Enregistrer la remise
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>
                Réinitialiser
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
