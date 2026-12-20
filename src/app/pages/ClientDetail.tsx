import { useParams, Link } from "react-router";
import {
  mockClients,
  getClientStatus,
  mockInvoices,
  mockActivations,
  mockClientInterventions,
  mockOffers,
  mockOfferOptions,
  mockClientOptions,
  mockEquipments,
  mockEquipmentStock,
  mockDiscounts,
  mockCommercialGestures,
  mockOfferOptionCategories,
  mockActivationProcedures,
  type CommercialGestureType,
  type InterventionStatus,
  type InterventionType,
  type Discount,
  type ProcedureStepStatus,
} from "../data/mockData";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, ClipboardList, CheckCircle2, Circle, XCircle, AlertTriangle, Wrench } from "lucide-react";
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
import { buildInvoiceItems, calculateMonthlyAmount } from "../utils/billing";

const GESTURE_LABELS: Record<CommercialGestureType, string> = {
  reduction: "Réduction",
  avoir: "Avoir",
  "mois-offert": "Mois offert",
  "remise-ponctuelle": "Remise ponctuelle",
  "equipement-gratuit": "Équipement gratuit",
  upgrade: "Upgrade",
  "frais-annules": "Frais annulés",
  autre: "Autre",
};

const INTERVENTION_TYPE_LABELS: Record<InterventionType, string> = {
  activation: "Activation",
  depannage: "Dépannage",
  demenagement: "Déménagement",
  maintenance: "Maintenance",
};

const INTERVENTION_STATUS_STYLES: Record<InterventionStatus, string> = {
  "planifié": "bg-blue-100 text-blue-700",
  "en cours": "bg-amber-100 text-amber-700",
  "terminée": "bg-green-100 text-green-700",
  "annulé": "bg-gray-100 text-gray-600",
};

function getInterventionDate(intervention: (typeof mockClientInterventions)[number]): string {
  return intervention.completedAt ?? intervention.scheduledDate ?? intervention.createdAt;
}

function formatInterventionDate(value: string | null): string {
  if (!value) return "Non renseignée";
  return new Date(value).toLocaleString("fr-FR", {
    dateStyle: "medium",
    ...(value.includes("T") || value.includes(" ") ? { timeStyle: "short" as const } : {}),
  });
}

function isDiscountActive(discount: Discount, today = new Date()): boolean {
  const start = new Date(discount.dateAjout);
  const end = new Date(start);
  end.setMonth(end.getMonth() + discount.validity);
  return start <= today && end >= today;
}

function formatPrice(amount: number): string {
  return `${amount.toFixed(2)} €`;
}

const STEP_CONFIG: Record<ProcedureStepStatus, { icon: React.ReactNode; color: string; badge: string }> = {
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
  const [showRaccordementInterventions, setShowRaccordementInterventions] = useState(false);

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
  const activationIds = new Set(clientActivations.map((activation) => activation.id));
  const raccordementInterventions = mockClientInterventions
    .filter(
      (intervention) =>
        intervention.clientId === id &&
        intervention.motif === "raccordement" &&
        intervention.activationId !== null &&
        activationIds.has(intervention.activationId),
    )
    .sort((left, right) =>
      new Date(getInterventionDate(right)).getTime() -
      new Date(getInterventionDate(left)).getTime()
    );
  const clientInterventions = mockClientInterventions
    .filter(
      (intervention) =>
        intervention.clientId === id &&
        intervention.status === "terminée" &&
        Boolean(intervention.comment.trim()),
    )
    .sort((left, right) =>
      new Date(getInterventionDate(right)).getTime() -
      new Date(getInterventionDate(left)).getTime()
    );
  const offer = mockOffers.find((item) => item.id === client.offer_id);
  const clientStatus = getClientStatus(client.status_id);
  const equipments = mockEquipments.filter((item) => item.clientId === client.id);
  const activeDiscounts = mockDiscounts.filter(
    (item) => item.clientId === client.id && isDiscountActive(item)
  );
  const commercialGestures = mockCommercialGestures.filter(
    (item) => item.clientId === client.id
  );
  const offerName = offer?.name ?? "—";
  const offerPrice = offer?.price;
  const clientOptions = mockClientOptions
    .filter((item) => item.clientId === client.id && item.offerId === client.offer_id)
    .flatMap((clientOption) => {
      const option = mockOfferOptions.find((item) => item.id === clientOption.optionId);
      return option ? [{ ...option, price: clientOption.monthlyPrice }] : [];
    });
  const monthlyAmount = calculateMonthlyAmount(offer, clientOptions, activeDiscounts);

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
                    clientStatus.status === "actif"
                      ? "default"
                      : clientStatus.status === "suspendu"
                      ? "destructive"
                      : "outline"
                  }
                >
                  {clientStatus.status}
                </Badge>
              </div>
              <p className="text-gray-600">N° Client: {client.clientNumber}</p>
              {clientStatus.explanation && (
                <p className="text-sm text-red-600">{clientStatus.explanation}</p>
              )}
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Résumé du compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Nom du client</p>
                      <p className="font-medium">
                        {client.firstName} {client.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date de souscription</p>
                      <p className="font-medium">
                        {new Date(client.activationDate).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Nom de l'offre</p>
                      <p className="font-medium">{offerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Engagement</p>
                      <p className="font-medium">{offer?.engagement ?? "—"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Prix de l'offre</p>
                      <p className="font-medium text-blue-600 text-lg">
                        {offerPrice != null ? (
                          <>
                            {formatPrice(offerPrice)}
                            <span className="text-sm font-normal text-gray-500"> /mois</span>
                          </>
                        ) : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border bg-gray-50 p-4">
                      <p className="text-sm font-semibold mb-2">Équipements</p>
                      {equipments.length === 0 ? (
                        <p className="text-sm text-gray-500">Aucun équipement</p>
                      ) : (
                        <ul className="space-y-1">
                          {equipments.map((equipment) => (
                            <li key={equipment.id} className="text-sm text-gray-700">
                              {mockEquipmentStock.find((stock) => stock.id === equipment.equipment_stock_id)?.name ?? "Équipement inconnu"}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-xl border bg-gray-50 p-4">
                      <p className="text-sm font-semibold mb-2">Options souscrites</p>
                      {clientOptions.length === 0 ? (
                        <p className="text-sm text-gray-500">Aucune option souscrite</p>
                      ) : (
                        <div className="space-y-3">
                          {mockOfferOptionCategories.map((category) => {
                            const categoryOptions = clientOptions.filter(
                              (option) => option.category === category.id
                            );
                            if (categoryOptions.length === 0) return null;

                            return (
                              <div key={category.id}>
                                <p className="text-xs font-medium text-gray-500 mb-1">
                                  {category.label}
                                </p>
                                <ul className="space-y-1">
                                  {categoryOptions.map((option) => (
                                    <li
                                      key={option.id}
                                      className="flex items-center justify-between gap-3 text-sm text-gray-700"
                                    >
                                      <span>{option.name}</span>
                                      <span className="text-gray-500 shrink-0">
                                        {option.price === 0 ? "inclus" : `${formatPrice(option.price)}/mois`}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="rounded-xl border bg-gray-50 p-4">
                      <p className="text-sm font-semibold mb-2">Remises actives</p>
                      {activeDiscounts.length === 0 ? (
                        <p className="text-sm text-gray-500">Aucune remise active</p>
                      ) : (
                        <ul className="space-y-2">
                          {activeDiscounts.map((discount) => (
                            <li key={discount.id} className="text-sm text-gray-700">
                              <p className="font-medium">{discount.label}</p>
                              <p className="text-xs text-gray-500">
                                {formatPrice(discount.amount)}/mois · {discount.validity} mois
                                {" · "}depuis le{" "}
                                {new Date(discount.dateAjout).toLocaleDateString("fr-FR")}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-xl border bg-gray-50 p-4">
                      <p className="text-sm font-semibold mb-2">Geste commercial</p>
                      {commercialGestures.length === 0 ? (
                        <p className="text-sm text-gray-500">Aucun geste commercial</p>
                      ) : (
                        <ul className="space-y-2">
                          {commercialGestures.map((gesture) => (
                            <li key={gesture.id} className="text-sm text-gray-700">
                              <p className="font-medium">
                                {GESTURE_LABELS[gesture.gestureType]}
                                {gesture.amount != null ? ` · ${formatPrice(gesture.amount)}` : ""}
                              </p>
                              <p className="text-xs text-gray-500">
                                {gesture.reason}
                                {" · "}
                                {new Date(gesture.dateAjout).toLocaleDateString("fr-FR")}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        <Wrench className="h-4 w-4 mr-2" />
                        Voir les interventions
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <Wrench className="h-5 w-5 text-blue-600" />
                          Interventions
                        </DialogTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {client.firstName} {client.lastName} — {client.clientNumber}
                        </p>
                      </DialogHeader>

                      {clientInterventions.length === 0 ? (
                        <p className="py-6 text-center text-sm text-gray-500">
                          Aucune intervention terminée avec commentaire pour ce client.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {clientInterventions.map((intervention) => (
                            <article key={intervention.id} className="rounded-lg border p-4">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <p className="font-semibold">
                                    {INTERVENTION_TYPE_LABELS[intervention.interventionType]}
                                  </p>
                                  <p className="mt-1 text-sm text-gray-500">
                                    {intervention.completedAt
                                      ? `Terminée le ${formatInterventionDate(intervention.completedAt)}`
                                      : `Prévue le ${formatInterventionDate(intervention.scheduledDate)}`}
                                  </p>
                                </div>
                                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${INTERVENTION_STATUS_STYLES[intervention.status]}`}>
                                  {intervention.status}
                                </span>
                              </div>
                              {intervention.technician && (
                                <p className="mt-3 text-sm text-gray-700">
                                  <span className="font-medium">Technicien : </span>
                                  {intervention.technician}
                                </p>
                              )}
                              <p className="mt-2 text-sm text-gray-600">{intervention.comment}</p>
                              {intervention.postInterventionStatus && (
                                <p className={`mt-3 text-sm font-medium ${intervention.postInterventionStatus === "ok" ? "text-green-700" : "text-red-700"}`}>
                                  Résultat : {intervention.postInterventionStatus === "ok" ? "Conforme" : "Non conforme"}
                                </p>
                              )}
                            </article>
                          ))}
                        </div>
                      )}

                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Fermer</Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  {/* Activation procedures dialog */}
                  <Dialog onOpenChange={() => {
                    setCancelConfirm(false);
                    setCancelled(false);
                    setShowRaccordementInterventions(false);
                  }}>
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
                          <div className="space-y-3">
                            <Button
                              className="w-full"
                              variant="outline"
                              aria-expanded={showRaccordementInterventions}
                              onClick={() => setShowRaccordementInterventions((visible) => !visible)}
                            >
                              <Wrench className="h-4 w-4 mr-2" />
                              {showRaccordementInterventions
                                ? "Masquer les interventions de raccordement"
                                : "Afficher les interventions de raccordement"}
                            </Button>

                            {showRaccordementInterventions && (
                              raccordementInterventions.length === 0 ? (
                                <p className="rounded-lg border bg-gray-50 px-4 py-3 text-center text-sm text-gray-500">
                                  Aucune intervention de raccordement liée aux activations de ce client.
                                </p>
                              ) : (
                                <div className="space-y-3">
                                  {raccordementInterventions.map((intervention) => {
                                    const activation = clientActivations.find(
                                      (item) => item.id === intervention.activationId,
                                    );
                                    const hasCompletedComment =
                                      intervention.status === "terminée" &&
                                      Boolean(intervention.comment.trim());

                                    return (
                                      <article key={intervention.id} className="rounded-lg border p-4">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                          <div>
                                            <p className="font-semibold">Raccordement</p>
                                            {activation && (
                                              <p className="mt-1 text-sm text-gray-500">
                                                {activation.serviceType}
                                              </p>
                                            )}
                                            <p className="mt-1 text-sm text-gray-500">
                                              {intervention.completedAt
                                                ? `Terminée le ${formatInterventionDate(intervention.completedAt)}`
                                                : `Prévue le ${formatInterventionDate(intervention.scheduledDate)}`}
                                            </p>
                                          </div>
                                          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${INTERVENTION_STATUS_STYLES[intervention.status]}`}>
                                            {intervention.status}
                                          </span>
                                        </div>
                                        {intervention.technician && (
                                          <p className="mt-3 text-sm text-gray-700">
                                            <span className="font-medium">Technicien : </span>
                                            {intervention.technician}
                                          </p>
                                        )}
                                        {hasCompletedComment && (
                                          <p className="mt-2 text-sm text-gray-600">
                                            {intervention.comment}
                                          </p>
                                        )}
                                        {intervention.postInterventionStatus && (
                                          <p className={`mt-3 text-sm font-medium ${intervention.postInterventionStatus === "ok" ? "text-green-700" : "text-red-700"}`}>
                                            Résultat : {intervention.postInterventionStatus === "ok" ? "Conforme" : "Non conforme"}
                                          </p>
                                        )}
                                      </article>
                                    );
                                  })}
                                </div>
                              )
                            )}
                          </div>

                          {/* Progress bar */}
                          <div className="flex items-center gap-1 mb-2">
                            {mockActivationProcedures.map((step, i) => (
                              <div key={step.id} className="flex items-center flex-1">
                                <div className={`h-2 flex-1 rounded-full ${
                                  step.status === "done" ? "bg-green-400" :
                                  step.status === "in_progress" ? "bg-blue-400" :
                                  step.status === "failed" ? "bg-red-400" :
                                  "bg-gray-200"
                                }`} />
                                {i < mockActivationProcedures.length - 1 && (
                                  <div className="w-1" />
                                )}
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-gray-400 mb-4">
                            {mockActivationProcedures.filter((s) => s.status === "done").length} / {mockActivationProcedures.length} étapes terminées
                          </p>

                          {/* Steps */}
                          <div className="space-y-3">
                            {mockActivationProcedures.map((step, index) => {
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
                    <p className="text-sm text-gray-500">Montant mensuel net</p>
                    <p className="text-xl font-bold text-blue-600">
                      {offerPrice != null ? `${formatPrice(monthlyAmount)} /mois` : "—"}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {clientInvoices.length === 0 ? (
                  <p className="text-gray-500">Aucune facture disponible</p>
                ) : (
                  <div className="space-y-3">
                    {clientInvoices.map((invoice) => {
                      const detailedItems = buildInvoiceItems(invoice.id, offer, clientOptions, activeDiscounts);
                      const detailedSubtotal = detailedItems.reduce(
                        (total, item) => total + item.totalPrice,
                        0
                      );
                      const isPriceMatching = offerPrice != null && Math.abs(detailedSubtotal - invoice.amount) < 0.01;
                      return (
                        <div
                          key={invoice.id}
                          className={`p-4 rounded-lg border-2 ${
                            isPriceMatching ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                              <p className="font-medium">{invoice.invoiceNumber}</p>
                              <p className="text-sm text-gray-600">
                                {new Date(invoice.date).toLocaleDateString("fr-FR")}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold ${isPriceMatching ? 'text-blue-600' : ''}`}>
                                {detailedSubtotal.toFixed(2)} €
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

                          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                            <table className="w-full text-sm">
                              <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                  <th className="px-3 py-2 text-left font-medium">Description</th>
                                  <th className="w-20 px-3 py-2 text-right font-medium">Qté</th>
                                  <th className="w-28 px-3 py-2 text-right font-medium">Prix unit.</th>
                                  <th className="w-28 px-3 py-2 text-right font-medium">Total</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                {detailedItems.map((item) => (
                                  <tr key={item.id}>
                                    <td className="px-3 py-2.5 text-gray-700">{item.description}</td>
                                    <td className="px-3 py-2.5 text-right text-gray-600">{item.quantity}</td>
                                    <td className={`px-3 py-2.5 text-right ${item.unitPrice < 0 ? 'text-green-600' : 'text-gray-600'}`}>
                                      {formatPrice(item.unitPrice)}
                                    </td>
                                    <td className={`px-3 py-2.5 text-right font-medium ${item.totalPrice < 0 ? 'text-green-600' : 'text-gray-800'}`}>
                                      {formatPrice(item.totalPrice)}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                              <tfoot>
                                <tr className="border-t border-gray-200 bg-gray-50">
                                  <td colSpan={3} className="px-3 py-2.5 text-right font-medium text-gray-700">
                                    Total mensuel
                                  </td>
                                  <td className="px-3 py-2.5 text-right font-bold text-blue-600">
                                    {formatPrice(detailedSubtotal)}
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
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