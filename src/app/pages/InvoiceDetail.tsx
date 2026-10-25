import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, Download, Printer, Mail, Eye, Receipt } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { mockInvoices, mockClients } from "../data/mockData";
import { useState } from "react";

export function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const invoice = mockInvoices.find((inv) => inv.id === id);
  const client = invoice ? mockClients.find((c) => c.id === invoice.clientId) : null;

  // Filtrer toutes les factures de ce client
  const clientInvoices = invoice
    ? mockInvoices.filter((inv) => inv.clientId === invoice.clientId)
    : [];

  if (!invoice || !client) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-xl font-bold mb-4">Facture introuvable</h2>
              <p className="text-gray-600 mb-6">
                La facture demandée n'existe pas ou a été supprimée.
              </p>
              <Button onClick={() => navigate("/invoices")}>
                Retour aux factures
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert("Fonctionnalité de téléchargement - à connecter avec votre API");
  };

  const handleSendEmail = () => {
    alert("Envoi par email - à connecter avec votre API");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/invoices">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux factures
              </Button>
            </Link>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleSendEmail}>
                <Mail className="h-4 w-4 mr-2" />
                Envoyer
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                Imprimer
              </Button>
              <Button variant="default" size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Télécharger PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-8 md:p-12">
            {/* En-tête de la facture */}
            <div className="flex flex-col md:flex-row justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">FACTURE</h1>
                <p className="text-gray-600">N° {invoice.invoiceNumber}</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge
                  variant={
                    invoice.status === "payée"
                      ? "default"
                      : invoice.status === "en retard"
                      ? "destructive"
                      : "outline"
                  }
                  className="text-base px-4 py-1"
                >
                  {invoice.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Informations entreprise et client */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-semibold text-lg mb-3">De :</h3>
                <div className="text-gray-700">
                  <p className="font-semibold">Centre de Formation Commercial</p>
                  <p>25 Avenue des Télécommunications</p>
                  <p>75015 Paris</p>
                  <p>France</p>
                  <p className="mt-2">
                    <span className="font-medium">SIRET:</span> 123 456 789 00012
                  </p>
                  <p>
                    <span className="font-medium">TVA:</span> FR12345678900
                  </p>
                  <p className="mt-2">
                    <span className="font-medium">Email:</span> contact@formation.fr
                  </p>
                  <p>
                    <span className="font-medium">Tél:</span> +33 1 23 45 67 89
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">À :</h3>
                <div className="text-gray-700">
                  <p className="font-semibold">
                    {client.firstName} {client.lastName}
                  </p>
                  <p>{client.address}</p>
                  <p>
                    {client.postalCode} {client.city}
                  </p>
                  <p>France</p>
                  <p className="mt-2">
                    <span className="font-medium">N° Client:</span> {client.clientNumber}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span> {client.email}
                  </p>
                  <p>
                    <span className="font-medium">Tél:</span> {client.phone}
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Détails de la facture */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div>
                <p className="text-sm text-gray-600">Date de facturation</p>
                <p className="font-semibold">
                  {new Date(invoice.date).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date d'échéance</p>
                <p className="font-semibold">
                  {new Date(invoice.dueDate).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              {invoice.paymentDate && (
                <div>
                  <p className="text-sm text-gray-600">Date de paiement</p>
                  <p className="font-semibold text-green-600">
                    {new Date(invoice.paymentDate).toLocaleDateString("fr-FR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              )}
            </div>

            {/* Tableau des items */}
            <div className="mb-8 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50%]">Description</TableHead>
                    <TableHead className="text-center">Quantité</TableHead>
                    <TableHead className="text-right">Prix unitaire</TableHead>
                    <TableHead className="text-right">Total HT</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoice.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-center">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right">
                        {item.unitPrice.toFixed(2)} €
                      </TableCell>
                      <TableCell className="text-right">
                        {item.totalPrice.toFixed(2)} €
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3} className="text-right font-medium">
                      Sous-total HT
                    </TableCell>
                    <TableCell className="text-right">
                      {invoice.subtotal.toFixed(2)} €
                    </TableCell>
                  </TableRow>
                  {invoice.discount && invoice.discount > 0 && (
                    <TableRow>
                      <TableCell colSpan={3} className="text-right font-medium">
                        Remise
                      </TableCell>
                      <TableCell className="text-right text-green-600">
                        -{invoice.discount.toFixed(2)} €
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow>
                    <TableCell colSpan={3} className="text-right font-medium">
                      TVA ({invoice.taxRate}%)
                    </TableCell>
                    <TableCell className="text-right">
                      {invoice.taxAmount.toFixed(2)} €
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={3} className="text-right text-lg font-bold">
                      Total TTC
                    </TableCell>
                    <TableCell className="text-right text-lg font-bold">
                      {invoice.amount.toFixed(2)} €
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            {/* Informations de paiement */}
            {invoice.paymentMethod && (
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3">
                  Informations de paiement
                </h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700">
                    <span className="font-medium">Méthode de paiement:</span>{" "}
                    {invoice.paymentMethod}
                  </p>
                  {invoice.status === "payée" && (
                    <p className="text-green-600 font-medium mt-2">
                      ✓ Paiement reçu et validé
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Notes */}
            {invoice.notes && (
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3">Notes</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {invoice.notes}
                </p>
              </div>
            )}

            <Separator className="my-6" />

            {/* Conditions */}
            <div className="text-sm text-gray-600">
              <h3 className="font-semibold text-gray-700 mb-2">
                Conditions de paiement
              </h3>
              <p>
                Paiement à effectuer sous 15 jours à réception de la facture.
              </p>
              <p className="mt-2">
                En cas de retard de paiement, une pénalité de 3 fois le taux
                d'intérêt légal sera appliquée, ainsi qu'une indemnité forfaitaire
                pour frais de recouvrement de 40 euros.
              </p>
              <p className="mt-4 text-xs text-gray-500">
                Cette facture est générée automatiquement par le système de
                formation commerciale. Pour toute question, contactez-nous à
                contact@formation.fr
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Section liens rapides (cachée à l'impression) */}
        <div className="mt-6 print:hidden">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Liens rapides</h3>
              <div className="flex flex-wrap gap-3">
                <Link to={`/client/${client.id}`}>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Voir la fiche client
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate(
                      `/commercial-gesture?clientNumber=${encodeURIComponent(client.clientNumber)}`
                    )
                  }
                >
                  Créer un avoir
                </Button>
                <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Receipt className="h-4 w-4 mr-2" />
                      Historique des paiements
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Historique des factures</DialogTitle>
                      <DialogDescription>
                        Toutes les factures de {client.firstName} {client.lastName} ({client.clientNumber})
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-4">
                      {/* Statistiques */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <Card>
                          <CardContent className="pt-4">
                            <div className="text-center">
                              <p className="text-sm text-gray-600">Total facturé</p>
                              <p className="text-2xl font-bold mt-1">
                                {clientInvoices
                                  .reduce((sum, inv) => sum + inv.amount, 0)
                                  .toFixed(2)} €
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-4">
                            <div className="text-center">
                              <p className="text-sm text-gray-600">Factures payées</p>
                              <p className="text-2xl font-bold text-green-600 mt-1">
                                {clientInvoices.filter((inv) => inv.status === "payée").length}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-4">
                            <div className="text-center">
                              <p className="text-sm text-gray-600">En retard</p>
                              <p className="text-2xl font-bold text-red-600 mt-1">
                                {clientInvoices.filter((inv) => inv.status === "en retard").length}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Tableau des factures */}
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>N° Facture</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Échéance</TableHead>
                              <TableHead>Montant</TableHead>
                              <TableHead>Méthode</TableHead>
                              <TableHead>Statut</TableHead>
                              <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {clientInvoices
                              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                              .map((inv) => (
                              <TableRow 
                                key={inv.id}
                                className={inv.id === invoice.id ? "bg-blue-50" : ""}
                              >
                                <TableCell className="font-medium">
                                  {inv.invoiceNumber}
                                  {inv.id === invoice.id && (
                                    <span className="ml-2 text-xs text-blue-600">(actuelle)</span>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {new Date(inv.date).toLocaleDateString("fr-FR")}
                                </TableCell>
                                <TableCell>
                                  {new Date(inv.dueDate).toLocaleDateString("fr-FR")}
                                </TableCell>
                                <TableCell className="font-semibold">
                                  {inv.amount.toFixed(2)} €
                                </TableCell>
                                <TableCell>
                                  {inv.paymentMethod || "-"}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant={
                                      inv.status === "payée"
                                        ? "default"
                                        : inv.status === "en retard"
                                        ? "destructive"
                                        : "outline"
                                    }
                                  >
                                    {inv.status}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                      setIsHistoryOpen(false);
                                      navigate(`/invoices/${inv.id}`);
                                    }}
                                    disabled={inv.id === invoice.id}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>

                      {clientInvoices.length === 0 && (
                        <p className="text-center text-gray-500 py-8">
                          Aucune facture trouvée pour ce client.
                        </p>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}