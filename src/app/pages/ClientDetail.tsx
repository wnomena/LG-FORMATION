import { useParams, Link } from "react-router";
import { mockClients, mockInvoices, mockActivations } from "../data/mockData";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, ClipboardList, CheckCircle2, Circle, XCircle, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "../components/ui/dialog";
import { useState } from "react";

type ProcedureStep = {
  id: string;
  label: string;
  description: string;
  status: "done" | "in_progress" | "pending" | "failed";
};

const ACTIVATION_PROCEDURES: ProcedureStep[] = [
  {
    id: "number",
    label: "Récupération du numéro",
    description: "Portage ou attribution du numéro de ligne vers le compte client. Vérification de la disponibilité et réservation dans le système.",
    status: "done",
  },
  {
    id: "fiber",
    label: "Installation des fibres",
    description: "Passage du technicien pour le raccordement physique au point de mutualisation. Tirage du câble et connexion au boîtier optique.",
    status: "done",
  },
  {
    id: "address",
    label: "Création de l'adresse",
    description: "Enregistrement de l'adresse d'installation dans la base réseau. Association du point de livraison (PTO) à l'identifiant client.",
    status: "in_progress",
  },
  {
    id: "activation",
    label: "Activation de la ligne",
    description: "Activation technique de la ligne par le prestataire réseau. Test de débit et validation de la synchronisation. Envoi des identifiants au client.",
    status: "pending",
  },
];

const STEP_CONFIG: Record<ProcedureStep["status"], { icon: React.ReactNode; color: string; badge: string }> = {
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

export function ClientDetail() {
  const { id } = useParams();
  const client = mockClients.find((c) => c.id === id);
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  if (!client) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">Client non trouvé</p>
          <Link to="/">
            <Button>Retour à l'accueil</Button>
          </Link>
        </div>
      </div>
    );
  }

  const clientInvoices = mockInvoices.filter((inv) => inv.clientId === id);
  const clientActivations = mockActivations.filter((act) => act.clientId === id);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Client Header */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">
                  {client.firstName} {client.lastName}
                </h1>
                <Badge
                  variant={
                    client.status === "actif"
                      ? "default"
                      : client.status === "suspendu"
                      ? "destructive"
                      : "outline"
                  }
                >
                  {client.status}
                </Badge>
              </div>
              <p className="text-gray-600">N° Client: {client.clientNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Type de contrat</p>
              <p className="text-lg font-semibold">{client.contractType}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2 text-gray-700">
              <Mail className="h-4 w-4" />
              <span>{client.email}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Phone className="h-4 w-4" />
              <span>{client.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <MapPin className="h-4 w-4" />
              <span>
                {client.address}, {client.postalCode} {client.city}
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar className="h-4 w-4" />
              <span>
                Activé le:{" "}
                {new Date(client.activationDate).toLocaleDateString("fr-FR")}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="invoices">Factures</TabsTrigger>
            <TabsTrigger value="activations">Activations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informations du compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Statut</p>
                    <p className="font-medium">{client.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Type de contrat</p>
                    <p className="font-medium">{client.contractType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Prix de l'offre</p>
                    <p className="font-medium text-blue-600 text-lg">
                      {client.offerPrice.toFixed(2)} €
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Département</p>
                    <p className="font-medium">{client.department}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Actions rapides</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link
                    to={`/moving?clientNumber=${encodeURIComponent(client.clientNumber)}`}
                  >
                    <Button className="w-full" variant="outline">
                      Déménager
                    </Button>
                  </Link>
                  <Link
                    to={`/termination?clientNumber=${encodeURIComponent(client.clientNumber)}`}
                  >
                    <Button className="w-full" variant="outline">
                      Résiliation
                    </Button>
                  </Link>

                  {/* Activation procedures dialog */}
                  <Dialog onOpenChange={() => { setCancelConfirm(false); setCancelled(false); }}>
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        <ClipboardList className="h-4 w-4 mr-2" />
                        Procédures d'activation
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <ClipboardList className="h-5 w-5 text-blue-600" />
                          Procédures d'activation
                        </DialogTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {client.firstName} {client.lastName} — {client.clientNumber}
                        </p>
                      </DialogHeader>

                      {cancelled ? (
                        <div className="flex flex-col items-center text-center gap-3 py-6">
                          <XCircle className="h-12 w-12 text-red-400" />
                          <div>
                            <p className="font-semibold text-red-700">Activation annulée</p>
                            <p className="text-sm text-gray-500 mt-1">
                              L'activation a été annulée. Une nouvelle demande peut être créée depuis le suivi d'activation.
                            </p>
                          </div>
                          <DialogClose asChild>
                            <Button variant="outline" className="mt-2">Fermer</Button>
                          </DialogClose>
                        </div>
                      ) : (
                        <>
                          {/* Progress bar */}
                          <div className="flex items-center gap-1 mb-2">
                            {ACTIVATION_PROCEDURES.map((step, i) => (
                              <div key={step.id} className="flex items-center flex-1">
                                <div className={`h-2 flex-1 rounded-full ${
                                  step.status === "done" ? "bg-green-400" :
                                  step.status === "in_progress" ? "bg-blue-400" :
                                  step.status === "failed" ? "bg-red-400" :
                                  "bg-gray-200"
                                }`} />
                                {i < ACTIVATION_PROCEDURES.length - 1 && (
                                  <div className="w-1" />
                                )}
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-gray-400 mb-4">
                            {ACTIVATION_PROCEDURES.filter((s) => s.status === "done").length} / {ACTIVATION_PROCEDURES.length} étapes terminées
                          </p>

                          {/* Steps */}
                          <div className="space-y-3">
                            {ACTIVATION_PROCEDURES.map((step, index) => {
                              const cfg = STEP_CONFIG[step.status];
                              return (
                                <div
                                  key={step.id}
                                  className={`flex gap-3 p-3.5 rounded-xl border ${cfg.color}`}
                                >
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

                          {/* Cancel section */}
                          <div className="mt-5 pt-4 border-t">
                            {!cancelConfirm ? (
                              <Button
                                variant="outline"
                                className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                                onClick={() => setCancelConfirm(true)}
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Annuler l'activation
                              </Button>
                            ) : (
                              <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-3">
                                <div className="flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                  <p className="text-sm text-red-800">
                                    Confirmez-vous l'annulation de l'activation ? Cette action interrompra le processus en cours et nécessitera une nouvelle demande pour relancer.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <Button
                                    variant="destructive"
                                    className="flex-1"
                                    onClick={() => setCancelled(true)}
                                  >
                                    Oui, annuler l'activation
                                  </Button>
                                  <Button
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => setCancelConfirm(false)}
                                  >
                                    Non, conserver
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {!cancelled && (
                        <DialogFooter className="mt-2">
                          <DialogClose asChild>
                            <Button variant="ghost" className="w-full">Fermer</Button>
                          </DialogClose>
                        </DialogFooter>
                      )}
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Factures</CardTitle>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Prix de l'offre</p>
                    <p className="text-xl font-bold text-blue-600">{client.offerPrice.toFixed(2)} €/mois</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {clientInvoices.length === 0 ? (
                  <p className="text-gray-500">Aucune facture disponible</p>
                ) : (
                  <div className="space-y-3">
                    {clientInvoices.map((invoice) => {
                      const isPriceMatching = invoice.amount === client.offerPrice;
                      return (
                        <div
                          key={invoice.id}
                          className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                            isPriceMatching ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div>
                            <p className="font-medium">{invoice.invoiceNumber}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(invoice.date).toLocaleDateString("fr-FR")}
                            </p>
                            {isPriceMatching && (
                              <p className="text-xs text-blue-600 mt-1">✓ Montant conforme à l'offre</p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className={`font-bold ${isPriceMatching ? 'text-blue-600' : ''}`}>
                              {invoice.amount.toFixed(2)} €
                            </p>
                            <Badge
                              variant={
                                invoice.status === "payée"
                                  ? "default"
                                  : invoice.status === "en retard"
                                  ? "destructive"
                                  : "outline"
                              }
                            >
                              {invoice.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activations">
            <Card>
              <CardHeader>
                <CardTitle>Suivi d'activation</CardTitle>
              </CardHeader>
              <CardContent>
                {clientActivations.length === 0 ? (
                  <p className="text-gray-500">Aucune activation en cours</p>
                ) : (
                  <div className="space-y-3">
                    {clientActivations.map((activation) => (
                      <div
                        key={activation.id}
                        className="p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-medium">{activation.serviceType}</p>
                          <Badge
                            variant={
                              activation.status === "terminée"
                                ? "default"
                                : activation.status === "annulée"
                                ? "destructive"
                                : "outline"
                            }
                          >
                            {activation.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">
                          Demande:{" "}
                          {new Date(activation.requestDate).toLocaleDateString(
                            "fr-FR"
                          )}
                        </p>
                        <p className="text-sm text-gray-600">
                          Planifié:{" "}
                          {new Date(activation.scheduledDate).toLocaleDateString(
                            "fr-FR"
                          )}
                        </p>
                        {activation.technician && (
                          <p className="text-sm text-gray-600">
                            Technicien: {activation.technician}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}