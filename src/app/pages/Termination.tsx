import { Link, useSearchParams } from "react-router";
import {
  ArrowLeft, Search, XCircle, AlertTriangle, CheckCircle2, Circle,
} from "lucide-react";
import {useEffect} from "react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose,
} from "../components/ui/dialog";
import { useState } from "react";
import { getClientStatus, mockClients, mockOffers, mockTerminations, type Termination as TerminationType } from "../data/mockData";
import { getInvoicePaymentBlockMessage } from "../utils/billing";

type StepStatus = "done" | "in_progress" | "pending" | "failed";
type TermStatus = TerminationType["status"];

const TERMINATION_REASONS: Record<string, string> = {
  demenagement: "Déménagement hors zone de couverture",
  prix: "Tarif trop élevé",
  qualite: "Insatisfaction qualité de service",
  concurrent: "Passage à un concurrent",
  "plus-besoin": "Plus besoin du service",
  autre: "Autre",
};

const STATUS_COLORS: Record<TermStatus, string> = {
  "en cours": "bg-orange-100 text-orange-700 border-orange-200",
  "terminée": "bg-green-100 text-green-700 border-green-200",
  "annulée": "bg-red-100 text-red-700 border-red-200",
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

export function Termination() {
  const [searchParams] = useSearchParams();
  const clientQueryFromUrl = searchParams.get("clientNumber") || "";
  const hasClientQuery = Boolean(clientQueryFromUrl.trim());

  // --- Form state ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<typeof mockClients[0] | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [formData, setFormData] = useState({
    reason: "",
    terminationDate: "",
    returnEquipment: false,
    comments: "",
  });

  // --- List state ---
  const [listSearch, setListSearch] = useState("");
  const [terminations, setTerminations] = useState<TerminationType[]>(mockTerminations);
  const [selectedTermination, setSelectedTermination] = useState<TerminationType | null>(null);
  const [cancelConfirm, setCancelConfirm] = useState(false);

  useEffect(() => {
    if (!clientQueryFromUrl) {
      setSearchQuery("");
      setSelectedClient(null);
      return;
    }

    const normalizedQuery = clientQueryFromUrl.trim();
    setSearchQuery(normalizedQuery);
    const client = mockClients.find(
      (c) =>
        c.clientNumber.toLowerCase().includes(normalizedQuery.toLowerCase()) ||
        c.id.toLowerCase() === normalizedQuery.toLowerCase() ||
        c.firstName.toLowerCase().includes(normalizedQuery.toLowerCase()) ||
        c.lastName.toLowerCase().includes(normalizedQuery.toLowerCase()) ||
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(normalizedQuery.toLowerCase())
    );
    setSelectedClient(client || null);
    setShowSuggestions(false);
  }, [clientQueryFromUrl]);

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
    if (!selectedClient) return;
    const paymentBlockMessage = getInvoicePaymentBlockMessage(selectedClient);
    if (paymentBlockMessage) {
      window.alert(paymentBlockMessage);
      return;
    }
    if (!formData.reason || !formData.terminationDate || !confirmed) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedClient(null);
    setSearchQuery("");
    setShowSuggestions(false);
    setSubmitted(false);
    setConfirmed(false);
    setFormData({ reason: "", terminationDate: "", returnEquipment: false, comments: "" });
  };

  const isFormValid =
    !!selectedClient && !!formData.reason && !!formData.terminationDate && confirmed;
  const isSubmitDisabled =
    !selectedClient || !searchQuery.trim() || !formData.reason || !formData.terminationDate || !confirmed;
  const isResetDisabled = hasClientQuery && !submitted;
  const selectedOffer = selectedClient
    ? mockOffers.find((offer) => offer.id === selectedClient.offer_id)
    : undefined;

  // --- List logic ---
  const filteredTerminations = listSearch.trim()
    ? terminations.filter((t) => {
        const client = mockClients.find((c) => c.id === t.clientId);
        const q = listSearch.toLowerCase();
        return (
          t.reason.toLowerCase().includes(q) ||
          t.status.toLowerCase().includes(q) ||
          (client &&
            (`${client.firstName} ${client.lastName}`.toLowerCase().includes(q) ||
              client.clientNumber.toLowerCase().includes(q)))
        );
      })
    : terminations;

  const handleCancelTermination = () => {
    if (!selectedTermination) return;
    setTerminations((prev) =>
      prev.map((t) =>
        t.id === selectedTermination.id ? { ...t, status: "annulée" as TermStatus } : t
      )
    );
    setSelectedTermination((prev) => prev ? { ...prev, status: "annulée" } : null);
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
            <h1 className="text-xl font-bold">Résiliation</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── New termination form ── */}
        {submitted && selectedClient ? (
          <Card className="border-green-300 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
                <div>
                  <p className="font-semibold text-green-800 text-lg">Résiliation enregistrée</p>
                  <p className="text-sm text-green-700 mt-1">
                    Contrat de <strong>{selectedClient.firstName} {selectedClient.lastName}</strong> résilié
                    au <strong>{new Date(formData.terminationDate).toLocaleDateString("fr-FR")}</strong>
                  </p>
                  <p className="text-sm text-green-600 mt-0.5">
                    Motif : {TERMINATION_REASONS[formData.reason] ?? formData.reason}
                  </p>
                  {formData.returnEquipment && (
                    <p className="text-sm text-amber-700 mt-1">Retour matériel requis</p>
                  )}
                </div>
                <Button onClick={handleReset} className="mt-2">Nouvelle résiliation</Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Step 1 — Client */}
            {hasClientQuery && <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <span className="bg-red-100 text-red-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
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
                        disabled={hasClientQuery}
                        onKeyDown={(e) => e.key === "Enter" && !hasClientQuery && (e.preventDefault(), handleSearch())}
                        onFocus={() => !hasClientQuery && setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                      />
                    </div>
                    <Button type="button" onClick={handleSearch} disabled={hasClientQuery}>Rechercher</Button>
                  </div>
                  {showSuggestions && filteredClients.length > 0 && (
                    <div className="absolute z-20 mt-1 left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto">
                      {filteredClients.map((client) => (
                        <button key={client.id} type="button"
                          className="w-full text-left px-4 py-2.5 hover:bg-gray-50 border-b last:border-0 text-sm"
                          onClick={() => selectClient(client)}>
                          <span className="font-medium">{client.firstName} {client.lastName}</span>
                          <span className="text-gray-400 ml-2">{client.clientNumber}</span>
                          <span className="text-gray-400 ml-2">— {client.contractType}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {selectedClient && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{selectedClient.firstName} {selectedClient.lastName}</p>
                        <Badge variant={getClientStatus(selectedClient.status_id).status === "actif" ? "default" : getClientStatus(selectedClient.status_id).status === "suspendu" ? "destructive" : "outline"}>
                          {getClientStatus(selectedClient.status_id).status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">N° {selectedClient.clientNumber}</p>
                      <p className="text-sm text-gray-600">{selectedClient.email}</p>
                      <p className="text-sm text-gray-600">{selectedClient.address}, {selectedClient.postalCode} {selectedClient.city}</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="text-xs text-gray-500">Offre</p>
                      <p className="font-semibold text-sm">{selectedClient.contractType}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{selectedOffer?.price ?? "—"} €/mois</p>
                    </div>
                  </div>
                )}
                {searchQuery && !selectedClient && filteredClients.length === 0 && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">Aucun client trouvé.</p>
                )}
              </CardContent>
            </Card>}

            {/* Step 2 — Motif + date */}
            {selectedClient && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-red-100 text-red-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                    Motif et date de résiliation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Motif de résiliation *</Label>
                    <Select value={formData.reason} onValueChange={(v) => setFormData({ ...formData, reason: v })}>
                      <SelectTrigger><SelectValue placeholder="Sélectionnez un motif" /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(TERMINATION_REASONS).map(([value, label]) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="terminationDate">Date de résiliation souhaitée *</Label>
                    <Input id="terminationDate" type="date" value={formData.terminationDate}
                      onChange={(e) => setFormData({ ...formData, terminationDate: e.target.value })} required />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Checkbox id="returnEquipment" checked={formData.returnEquipment}
                      onCheckedChange={(checked) => setFormData({ ...formData, returnEquipment: checked as boolean })} />
                    <Label htmlFor="returnEquipment" className="text-sm font-normal cursor-pointer">
                      Le client doit retourner le matériel (box, décodeur, etc.)
                    </Label>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3 — Commentaire + confirmation */}
            {selectedClient && formData.reason && formData.terminationDate && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="bg-red-100 text-red-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                    Commentaires et confirmation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="comments">Commentaires (optionnel)</Label>
                    <Textarea id="comments" placeholder="Informations complémentaires..."
                      value={formData.comments} onChange={(e) => setFormData({ ...formData, comments: e.target.value })} rows={3} />
                  </div>
                  <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-blue-500" />
                    <p>Un préavis de <strong>10 jours</strong> est requis. Des frais de résiliation peuvent s'appliquer selon les conditions du contrat.</p>
                  </div>
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-4">
                    <Checkbox id="confirmTermination" checked={confirmed}
                      onCheckedChange={(checked) => setConfirmed(checked as boolean)} />
                    <Label htmlFor="confirmTermination" className="text-sm font-medium text-red-800 cursor-pointer leading-snug">
                      Je confirme avoir vérifié les informations et je valide la demande de résiliation
                      pour <strong>{selectedClient.firstName} {selectedClient.lastName}</strong>. Cette action est définitive.
                    </Label>
                  </div>
                </CardContent>
              </Card>
            )}

            {hasClientQuery && (
              <div className="flex gap-3">
                <Button type="submit" variant="destructive" className="flex-1" >
                  <XCircle className="h-4 w-4 mr-2" />
                  Enregistrer la résiliation
                </Button>
                <Button type="button" variant="outline" onClick={handleReset} disabled={isResetDisabled}>Réinitialiser</Button>
              </div>
            )}
          </form>
        )}

        {/* ── Termination list ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Résiliations en cours</h2>
            <span className="text-sm text-gray-400">{filteredTerminations.length} dossier{filteredTerminations.length > 1 ? "s" : ""}</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Rechercher par client, motif, statut..."
              value={listSearch}
              onChange={(e) => setListSearch(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>

          {filteredTerminations.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-gray-400 text-sm">
                Aucune résiliation trouvée.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredTerminations.map((term) => {
                const client = mockClients.find((c) => c.id === term.clientId);
                const doneCount = term.steps.filter((s) => s.status === "done").length;
                return (
                  <button
                    key={term.id}
                    className="w-full text-left bg-white border rounded-xl p-4 hover:shadow-md hover:border-gray-300 transition-all"
                    onClick={() => { setSelectedTermination(term); setCancelConfirm(false); }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-sm">
                            {client ? `${client.firstName} ${client.lastName}` : "Client inconnu"}
                          </p>
                          {client && <span className="text-xs text-gray-400">{client.clientNumber}</span>}
                        </div>
                        <p className="text-sm text-gray-500 truncate">{TERMINATION_REASONS[term.reason] ?? term.reason}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          Résiliation le {new Date(term.terminationDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[term.status]}`}>
                          {term.status}
                        </span>
                        <span className="text-xs text-gray-400">{doneCount}/{term.steps.length} étapes</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 mt-3">
                      {term.steps.map((step) => (
                        <div key={step.id} className={`h-1.5 flex-1 rounded-full ${
                          step.status === "done" ? "bg-green-400" :
                          step.status === "in_progress" ? "bg-blue-400" :
                          step.status === "failed" ? "bg-red-400" : "bg-gray-200"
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
      <Dialog open={!!selectedTermination} onOpenChange={(open) => { if (!open) { setSelectedTermination(null); setCancelConfirm(false); } }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
          {selectedTermination && (() => {
            const client = mockClients.find((c) => c.id === selectedTermination.clientId);
            const doneCount = selectedTermination.steps.filter((s) => s.status === "done").length;
            const isClosed = selectedTermination.status === "terminée" || selectedTermination.status === "annulée";

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    Détail de la résiliation
                  </DialogTitle>
                  {client && (
                    <p className="text-sm text-gray-500 mt-0.5">
                      {client.firstName} {client.lastName} — {client.clientNumber}
                    </p>
                  )}
                </DialogHeader>

                {/* Info summary */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Motif</p>
                    <p className="font-medium">{TERMINATION_REASONS[selectedTermination.reason] ?? selectedTermination.reason}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Date souhaitée</p>
                    <p className="font-medium">{new Date(selectedTermination.terminationDate).toLocaleDateString("fr-FR")}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm px-1">
                  <span className={selectedTermination.returnEquipment ? "text-amber-700 font-medium" : "text-gray-400"}>
                    {selectedTermination.returnEquipment ? "⚠ Retour matériel requis" : "Pas de retour matériel"}
                  </span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[selectedTermination.status]}`}>
                    {selectedTermination.status}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-1">
                  {selectedTermination.steps.map((step) => (
                    <div key={step.id} className={`h-2 flex-1 rounded-full ${
                      step.status === "done" ? "bg-green-400" :
                      step.status === "in_progress" ? "bg-blue-400" :
                      step.status === "failed" ? "bg-red-400" : "bg-gray-200"
                    }`} />
                  ))}
                </div>
                <p className="text-xs text-gray-400 -mt-1">{doneCount}/{selectedTermination.steps.length} étapes terminées</p>

                {/* Steps */}
                <div className="space-y-3">
                  {selectedTermination.steps.map((step, index) => {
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

                {selectedTermination.comments && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                    <p className="font-medium mb-0.5">Note</p>
                    <p>{selectedTermination.comments}</p>
                  </div>
                )}

                {/* Cancel section — masqué si terminée ou annulée */}
                {!isClosed && (
                  <div className="pt-2 border-t">
                    {!cancelConfirm ? (
                      <Button
                        variant="outline"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                        onClick={() => setCancelConfirm(true)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Annuler la résiliation
                      </Button>
                    ) : (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-3">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                          <p className="text-sm text-red-800">
                            Confirmez-vous l'annulation de cette résiliation ? Le contrat du client sera maintenu et le dossier sera clôturé.
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="destructive" className="flex-1" onClick={handleCancelTermination}>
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

                {selectedTermination.status === "annulée" && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>Cette résiliation a été annulée. Le contrat du client est maintenu.</span>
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
