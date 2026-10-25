import { mockInvoices, type Client } from "../data/mockData";

export function getInvoicePaymentBlockMessage(
  client: Pick<Client, "id" | "firstName" | "lastName">
): string | null {
  const overdueInvoices = mockInvoices.filter(
    (invoice) => invoice.clientId === client.id && invoice.status === "en retard"
  );

  if (overdueInvoices.length === 0) return null;

  const invoiceNumbers = overdueInvoices.map((invoice) => invoice.invoiceNumber).join(", ");
  const amountDue = overdueInvoices.reduce((total, invoice) => total + invoice.amount, 0);

  return `Le client ${client.firstName} ${client.lastName} est suspendu en raison de factures en retard. Il doit obligatoirement régler les factures ${invoiceNumbers}, pour un montant total de ${amountDue.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}, avant de valider cette action.`;
}