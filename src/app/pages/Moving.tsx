import { Link, useSearchParams } from "react-router";
import {
  ArrowLeft, Search, Truck, MapPin, CheckCircle2, AlertCircle,
  Circle, XCircle, AlertTriangle, ArrowRight,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "../components/ui/dialog";
import { useEffect, useState } from "react";
import { getClientStatus, mockClients, mockMovings, type Moving as MovingType } from "../data/mockData";
import { getInvoicePaymentBlockMessage } from "../utils/billing";

type MovingStatus = MovingType["status"];
type StepStatus = "done" | "in_progress" | "pending" | "failed";

const STATUS_COLORS: Record<MovingStatus, string> = {
  "planifié": "bg-blue-100 text-blue-700 border-blue-200",
  "en cours": "bg-orange-100 text-orange-700 border-orange-200",
  "terminé": "bg-green-100 text-green-700 border-green-200",
  "annulé": "bg-red-100 text-red-700 border-red-200",
};

const STEP_CONFIG: Record<StepStatus, { icon: React.ReactNode; color: string; badge: string }> = {
  done: {
    icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    color: "border-green-200 bg-green-50",
    badge: "Terminé",
  },
  in_progress: {
    icon: <Circle className="h-5 w-5 text-blue-500 fill-blue-100" />,
    color: "border-blue-200 bg-blue-50",
    badge: "En cours",
  },
  pending: {
    icon: <Circle className="h-5 w-5 text-gray-300" />,
    color: "border-gray-200 bg-gray-50",
    badge: "En attente",
  },
  failed: {
    icon: <XCircle className="h-5 w-5 text-red-500" />,
    color: "border-red-200 bg-red-50",
    badge: "Échec",
  },
};

export function Moving() {
  const [searchParams] = useSearchParams();
  const clientQueryFromUrl = (searchParams.get("clientNumber") || "").trim();

  // --- New moving form state ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<typeof mockClients[0] | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    newAddress: "",
    newCity: "",
    newPostalCode: "",
    movingDate: "",
    notes: "",
  });

  // --- List state ---
  const [listSearch, setListSearch] = useState("");
  const [movings, setMovings] = useState<MovingType[]>(mockMovings);
  const [selectedMoving, setSelectedMoving] = useState<MovingType | null>(null);
  const [cancelConfirm, setCancelConfirm] = useState(false);

  const clientFromQuery = clientQueryFromUrl
    ? mockClients.find(
        (c) =>
          c.clientNumber.toLowerCase() === clientQueryFromUrl.toLowerCase() ||
          c.id.toLowerCase() === clientQueryFromUrl.toLowerCase() ||
          c.clientNumber.toLowerCase().includes(clientQueryFromUrl.toLowerCase()) ||
          c.firstName.toLowerCase().includes(clientQueryFromUrl.toLowerCase()) ||
          c.lastName.toLowerCase().includes(clientQueryFromUrl.toLowerCase()) ||
          `${c.firstName} ${c.lastName}`.toLowerCase().includes(clientQueryFromUrl.toLowerCase())
      ) ?? null
    : null;
  const hasOngoingMoveForClient = Boolean(
    clientFromQuery &&
      movings.some(
        (moving) =>
          moving.clientId === clientFromQuery.id &&
          (moving.status === "planifié" || moving.status === "en cours")
      )
  );

  const isClientSearchLocked = Boolean(clientQueryFromUrl && hasOngoingMoveForClient);
  const isNewMoveBlocked = Boolean(clientFromQuery && hasOngoingMoveForClient);

  useEffect(() => {
    if (!clientQueryFromUrl) {
      return;
    }

    const normalizedQuery = clientQueryFromUrl.trim();
    setListSearch(normalizedQuery);

    if (!clientFromQuery) {
      setSelectedClient(null);
      setSearchQuery("");
      setShowSuggestions(false);
      return;
    }

    const formattedClientQuery = `${clientFromQuery.firstName} ${clientFromQuery.lastName} — ${clientFromQuery.clientNumber}`;
    setSelectedClient(clientFromQuery);
    setSearchQuery(hasOngoingMoveForClient ? normalizedQuery : formattedClientQuery);
    setShowSuggestions(false);
  }, [clientQueryFromUrl, clientFromQuery, hasOngoingMoveForClient]);

  // --- Form logic ---
  const filteredClients = searchQuery.trim()
    ? mockClients.filter((c) => {
        const q = searchQuery.toLowerCase();
        return (
          c.clientNumber.toLowerCase().includes(q) ||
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
  };

  const handleSearch = () => {
    if (filteredClients.length === 1) selectClient(filteredClients[0]);
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isNewMoveBlocked || !selectedClient) return;
    const paymentBlockMessage = getInvoicePaymentBlockMessage(selectedClient);
    if (paymentBlockMessage) {
      window.alert(paymentBlockMessage);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedClient(null);
    setSearchQuery("");
    setShowSuggestions(false);
    setSubmitted(false);
    setFormData({ newAddress: "", newCity: "", newPostalCode: "", movingDate: "", notes: "" });
  };

  const isFormValid =
    !!selectedClient &&
    formData.newAddress.trim() &&
    formData.newCity.trim() &&
    formData.newPostalCode.trim() &&
    formData.movingDate;

  // --- List logic ---
  const filteredMovings = listSearch.trim()
    ? movings.filter((m) => {
        const client = mockClients.find((c) => c.id === m.clientId);
        const q = listSearch.toLowerCase();
        return (
          m.newCity.toLowerCase().includes(q) ||
          m.newAddress.toLowerCase().includes(q) ||
          m.oldCity.toLowerCase().includes(q) ||
          m.status.toLowerCase().includes(q) ||
          (client &&
            (`${client.firstName} ${client.lastName}`.toLowerCase().includes(q) ||
              client.clientNumber.toLowerCase().includes(q)))
        );
      })
    : movings;

  const handleCancelMoving = () => {
    if (!selectedMoving) return;
    setMovings((prev) =>
      prev.map((m) =>
        m.id === selectedMoving.id ? { ...m, status: "annulé" as MovingStatus } : m
      )
    );
    setSelectedMoving((prev) => prev ? { ...prev, status: "annulé" } : null);
    setCancelConfirm(false);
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
            <h1 className="text-xl font-bold">Déménagement</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── New moving form ── */}
        {submitted && selectedClient ? (
          <Card className="border-green-300 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
                <div>
                  <p className="font-semibold text-green-800 text-lg">Demande enregistrée avec succès</p>
                  <p className="text-sm text-green-700 mt-1">
                    Déménagement de <strong>{selectedClient.firstName} {selectedClient.lastName}</strong> prévu le{" "}
                    <strong>{new Date(formData.movingDate).toLocaleDateString("fr-FR")}</strong>
                  </p>
                  <p className="text-sm text-green-600 mt-0.5">
                    Nouvelle adresse : {formData.newAddress}, {formData.newPostalCode} {formData.newCity}
                  </p>
                </div>
                <Button onClick={handleReset} className="mt-2">
                  Nouveau déménagement
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : isNewMoveBlocked ? (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <AlertTriangle className="h-12 w-12 text-amber-500" />
                <div>
                  <p className="font-semibold text-amber-800 text-lg">Déménagement déjà en cours</p>
                  <p className="text-sm text-amber-700 mt-1">
                    Ce client a déjà un déménagement actif. La création d’un nouveau dossier est bloquée tant que ce déménagement n’est pas terminé ou annulé.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1 */}
            {clientQueryFromUrl && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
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
                          onChange={(e) => { setSearchQuery(e.target.value); setSelectedClient(null); setShowSuggestions(true); }}
                          className="pl-10"
                          disabled={isClientSearchLocked}
                          onKeyDown={(e) => e.key === "Enter" && !isClientSearchLocked && (e.preventDefault(), handleSearch())}
                          onFocus={() => !isClientSearchLocked && setShowSuggestions(true)}
                          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        />
                      </div>
                      <Button type="button" onClick={handleSearch} disabled={isClientSearchLocked}>Rechercher</Button>
                    </div>
                    {showSuggestions && filteredClients.length > 0 && (
                      <div className="absolute z-20 mt-1 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto">
                        {filteredClients.map((client) => (
                          <button key={client.id} type="button"
                            className="w-full text-left px-4 py-2.5 hover:bg-gray-50 border-b last:border-0 text-sm"
                            onClick={() => selectClient(client)}>
                            <span className="font-medium">{client.firstName} {client.lastName}</span>
                            <span className="text-gray-400 ml-2">{client.clientNumber}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {selectedClient && (
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold">{selectedClient.firstName} {selectedClient.lastName}</p>
                            <Badge variant={getClientStatus(selectedClient.status_id).status === "actif" ? "default" : getClientStatus(selectedClient.status_id).status === "suspendu" ? "destructive" : "outline"}>
                              {getClientStatus(selectedClient.status_id).status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">N° {selectedClient.clientNumber}</p>
                          <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
                            <MapPin className="h-3.5 w-3.5 text-gray-400" />
                            <span>Adresse actuelle : {selectedClient.address}, {selectedClient.postalCode} {selectedClient.city}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="text-xs text-gray-500">Offre</p>
                          <p className="font-semibold text-sm">{selectedClient.contractType}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {searchQuery && !selectedClient && filteredClients.length === 0 && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">Aucun client trouvé.</p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Step 2 */}
            {selectedClient && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                    Nouvelle adresse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="newAddress">Rue *</Label>
                    <Input id="newAddress" placeholder="42 Avenue des Champs" value={formData.newAddress}
                      onChange={(e) => setFormData({ ...formData, newAddress: e.target.value })} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="newPostalCode">Code postal *</Label>
                      <Input id="newPostalCode" placeholder="69001" value={formData.newPostalCode}
                        onChange={(e) => setFormData({ ...formData, newPostalCode: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newCity">Ville *</Label>
                      <Input id="newCity" placeholder="Lyon" value={formData.newCity}
                        onChange={(e) => setFormData({ ...formData, newCity: e.target.value })} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="movingDate">Date de déménagement *</Label>
                    <Input id="movingDate" type="date" value={formData.movingDate}
                      onChange={(e) => setFormData({ ...formData, movingDate: e.target.value })} required />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3 */}
            {selectedClient && formData.newAddress && formData.newCity && formData.movingDate && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                    Notes complémentaires (optionnel)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea placeholder="Informations particulières, contraintes d'accès, équipements à prévoir..."
                    value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={3} />
                  <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
                    <p>
                      Le transfert du service prend généralement <strong>5 à 7 jours ouvrés</strong>.
                      Prévenez le client de se connecter au moins <strong>2 semaines à l'avance</strong>.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
            {clientQueryFromUrl && (
            <div className="flex gap-3">
              <Button type="submit" className="flex-1" disabled={!isFormValid || isNewMoveBlocked}>
                <Truck className="h-4 w-4 mr-2" />
                Enregistrer le déménagement
              </Button>
              <Button type="button" variant="outline" onClick={handleReset}>Réinitialiser</Button>
            </div>
            )}
          </form>
        )}

        {/* ── Moving list ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Déménagements en cours</h2>
            <span className="text-sm text-gray-400">{filteredMovings.length} dossier{filteredMovings.length > 1 ? "s" : ""}</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Rechercher par client, ville, statut..."
              value={listSearch}
              onChange={(e) => setListSearch(e.target.value)}
              className="pl-10 bg-white"
              disabled={isClientSearchLocked}
            />
          </div>

          {filteredMovings.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-gray-400 text-sm">
                Aucun déménagement trouvé.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredMovings.map((moving) => {
                const client = mockClients.find((c) => c.id === moving.clientId);
                const doneCount = moving.steps.filter((s) => s.status === "done").length;
                return (
                  <button
                    key={moving.id}
                    className="w-full text-left bg-white border rounded-xl p-4 hover:shadow-md hover:border-gray-300 transition-all"
                    onClick={() => { setSelectedMoving(moving); setCancelConfirm(false); }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-sm">
                            {client ? `${client.firstName} ${client.lastName}` : "Client inconnu"}
                          </p>
                          {client && <span className="text-xs text-gray-400">{client.clientNumber}</span>}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{moving.oldCity}</span>
                          <ArrowRight className="h-3 w-3 shrink-0" />
                          <span className="truncate font-medium text-gray-700">{moving.newCity}</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          Déménagement le {new Date(moving.movingDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[moving.status]}`}>
                          {moving.status}
                        </span>
                        <span className="text-xs text-gray-400">{doneCount}/{moving.steps.length} étapes</span>
                      </div>
                    </div>

                    {/* Mini progress bar */}
                    <div className="flex items-center gap-0.5 mt-3">
                      {moving.steps.map((step) => (
                        <div key={step.id} className={`h-1.5 flex-1 rounded-full ${
                          step.status === "done" ? "bg-green-400" :
                          step.status === "in_progress" ? "bg-blue-400" :
                          step.status === "failed" ? "bg-red-400" :
                          "bg-gray-200"
                        }`} />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Detail dialog ── */}
      <Dialog open={!!selectedMoving} onOpenChange={(open) => { if (!open) { setSelectedMoving(null); setCancelConfirm(false); } }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
          {selectedMoving && (() => {
            const client = mockClients.find((c) => c.id === selectedMoving.clientId);
            const doneCount = selectedMoving.steps.filter((s) => s.status === "done").length;
            const isCancelled = selectedMoving.status === "annulé";
            const isTerminated = selectedMoving.status === "terminé";

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-blue-600" />
                    Détail du déménagement
                  </DialogTitle>
                  {client && (
                    <p className="text-sm text-gray-500 mt-0.5">
                      {client.firstName} {client.lastName} — {client.clientNumber}
                    </p>
                  )}
                </DialogHeader>

                {/* Addresses */}
                <div className="flex items-start gap-3 text-sm mt-2">
                  <div className="flex-1 bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Ancienne adresse</p>
                    <p className="font-medium">{selectedMoving.oldAddress}</p>
                    <p className="text-gray-500">{selectedMoving.oldPostalCode} {selectedMoving.oldCity}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 mt-4 shrink-0" />
                  <div className="flex-1 bg-blue-50 rounded-lg p-3">
                    <p className="text-xs text-blue-400 mb-1">Nouvelle adresse</p>
                    <p className="font-medium">{selectedMoving.newAddress}</p>
                    <p className="text-blue-600">{selectedMoving.newPostalCode} {selectedMoving.newCity}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 px-1">
                  <span>Déménagement le <strong>{new Date(selectedMoving.movingDate).toLocaleDateString("fr-FR")}</strong></span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[selectedMoving.status]}`}>
                    {selectedMoving.status}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-1">
                  {selectedMoving.steps.map((step) => (
                    <div key={step.id} className={`h-2 flex-1 rounded-full ${
                      step.status === "done" ? "bg-green-400" :
                      step.status === "in_progress" ? "bg-blue-400" :
                      step.status === "failed" ? "bg-red-400" :
                      "bg-gray-200"
                    }`} />
                  ))}
                </div>
                <p className="text-xs text-gray-400 -mt-1">{doneCount}/{selectedMoving.steps.length} étapes terminées</p>

                {/* Steps */}
                <div className="space-y-3">
                  {selectedMoving.steps.map((step, index) => {
                    const cfg = STEP_CONFIG[step.status];
                    return (
                      <div key={step.id} className={`flex gap-3 p-3.5 rounded-xl border ${cfg.color}`}>
                        <div className="shrink-0 mt-0.5">{cfg.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="font-medium text-sm">
                              <span className="text-gray-400 mr-1.5">{index + 1}.</span>
                              {step.label}
                            </p>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
                              step.status === "done" ? "bg-green-100 text-green-700" :
                              step.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                              step.status === "failed" ? "bg-red-100 text-red-700" :
                              "bg-gray-100 text-gray-500"
                            }`}>
                              {cfg.badge}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedMoving.notes && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                    <p className="font-medium mb-0.5">Note</p>
                    <p>{selectedMoving.notes}</p>
                  </div>
                )}

                {/* Cancel section */}
                {!isCancelled && !isTerminated && (
                  <div className="pt-2 border-t">
                    {!cancelConfirm ? (
                      <Button
                        variant="outline"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                        onClick={() => setCancelConfirm(true)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Annuler le déménagement
                      </Button>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-3">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                          <p className="text-sm text-red-800">
                            Confirmez-vous l'annulation du déménagement ? Le dossier sera clôturé et le client devra soumettre une nouvelle demande.
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="destructive" className="flex-1" onClick={handleCancelMoving}>
                            Oui, annuler
                          </Button>
                          <Button variant="outline" className="flex-1" onClick={() => setCancelConfirm(false)}>
                            Non, conserver
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {isCancelled && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>Ce déménagement a été annulé.</span>
                  </div>
                )}

                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="ghost" className="w-full">Fermer</Button>
                  </DialogClose>
                </DialogFooter>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
