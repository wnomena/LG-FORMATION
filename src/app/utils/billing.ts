import {
  mockInvoices,
  type Client,
  type Discount,
  type Offer,
  type OfferOption,
  type InvoiceItem,
} from "../data/mockData";

export function buildInvoiceItems(
  invoiceId: string,
  offer: Offer | undefined,
  options: Pick<OfferOption, "id" | "name" | "price">[],
  activeDiscounts: Discount[],
): InvoiceItem[] {
  if (!offer) return [];

  const items: InvoiceItem[] = [
    {
      id: `${invoiceId}-offer`,
      description: offer.name,
      quantity: 1,
      unitPrice: offer.price,
      totalPrice: offer.price,
    },
  ];

  options.forEach((option) => {
    items.push({
      id: `${invoiceId}-option-${option.id}`,
      description: option.name,
      quantity: 1,
      unitPrice: option.price,
      totalPrice: option.price,
    });
  });

  activeDiscounts.forEach((discount) => {
    items.push({
      id: `${invoiceId}-discount-${discount.id}`,
      description: discount.label,
      quantity: 1,
      unitPrice: -discount.amount,
      totalPrice: -discount.amount,
    });
  });

  return items;
}

export function calculateMonthlyAmount(
  offer: Pick<Offer, "price"> | undefined,
  options: Pick<OfferOption, "price">[],
  activeDiscounts: Discount[],
): number {
  const offerAmount = offer?.price ?? 0;
  const optionsAmount = options.reduce((total, option) => total + option.price, 0);
  const discountsAmount = activeDiscounts.reduce((total, discount) => total + discount.amount, 0);

  return Math.max(0, offerAmount + optionsAmount - discountsAmount);
}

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