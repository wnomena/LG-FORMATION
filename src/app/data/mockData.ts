import { mockGeneratedInvoices } from "./mockGeneratedInvoices";

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  avatar: string;
}

export interface Client {
  id: string;
  clientNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  department: string;
  status_id: number;
  statusSince?: string;
  contractType: string;
  activationDate: string;
  offer_id:number;
  paiementDate?: string; // Optional field for payment date
}

export interface ClientStatus {
  id: number;
  status: "actif" | "inactif" | "suspendu" | "en cours";
  explanation: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Invoice {
  id: string;
  clientId: string;
  invoiceNumber: string;
  amount: number;
  date: string;
  dueDate: string;
  status: "payée" | "en attente" | "en retard";
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  discount?: number;
  notes?: string;
  paymentMethod?: string;
  paymentDate?: string;
}

export type CommercialGestureType =
  | "reduction"
  | "avoir"
  | "mois-offert"
  | "remise-ponctuelle"
  | "equipement-gratuit"
  | "upgrade"
  | "frais-annules"
  | "autre";

export interface CommercialGesture {
  id: string;
  clientId: string;
  gestureType: CommercialGestureType;
  amount?: number;
  reason: string;
  description?: string;
  dateAjout: string;
  agentId: string;
}

export interface Discount {
  id: string;
  clientId: string;
  discountId: string;
  label: string;
  amount: number;
  validity: number;
  reason?: string;
  dateAjout: string;
  agentId: string;
}

export interface CreditNote {
  id: string;
  clientId: string;
  invoiceId?: string;
  amount: number;
  reason: string;
  description?: string;
  dateAjout: string;
  agentId: string;
}

export interface Activation {
  id: string;
  clientId: string;
  serviceType: string;
  requestDate: string;
  scheduledDate: string;
  status: "planifiée" | "en cours" | "terminée" | "annulée";
  technician?: string;
}

export type InterventionType = "activation" | "depannage" | "demenagement" | "maintenance";
export type InterventionMotif = "raccordement" | "dépannage" | "déménagement";
export type InterventionStatus = "planifié" | "en cours" | "terminée" | "annulé";

export interface ClientIntervention {
  id: string;
  clientId: string;
  activationId: string | null;
  motif: InterventionMotif;
  interventionType: InterventionType;
  technician: string | null;
  scheduledDate: string | null;
  completedAt: string | null;
  status: InterventionStatus;
  postInterventionStatus: "ok" | "ko" | null;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface MovingStep {
  id: string;
  label: string;
  description: string;
  status: "done" | "in_progress" | "pending" | "failed";
}

export interface Moving {
  id: string;
  clientId: string;
  requestDate: string;
  movingDate: string;
  oldAddress: string;
  oldCity: string;
  oldPostalCode: string;
  newAddress: string;
  newCity: string;
  newPostalCode: string;
  status: "planifié" | "en cours" | "terminé" | "annulé";
  notes?: string;
  steps: MovingStep[];
}

export interface TerminationStep {
  id: string;
  label: string;
  description: string;
  status: "done" | "in_progress" | "pending" | "failed";
}

export interface Termination {
  id: string;
  clientId: string;
  requestDate: string;
  terminationDate: string;
  reason: string;
  returnEquipment: boolean;
  status: "en cours" | "terminée" | "annulée";
  comments?: string;
  steps: TerminationStep[];
}

export interface Message {
  id: string;
  clientId: string;
  agentId: string;
  content: string;
  timestamp: string;
  sender: "agent" | "client";
}

export type OfferOptionCategoryId = "serie" | "divertissement" | "securite" | "fonctionnalite-base";

export interface OfferOption {
  id: string;
  name: string;
  category: OfferOptionCategoryId;
  price: number;
}

export interface ClientOfferOption {
  id: string;
  clientId: string;
  offerId: number;
  optionId: string;
  monthlyPrice: number;
}

export interface OfferOptionCategory {
  id: OfferOptionCategoryId;
  label: string;
}

export type ProcedureStepStatus = "done" | "in_progress" | "pending" | "failed";

export interface ProcedureStep {
  id: string;
  label: string;
  description: string;
  status: ProcedureStepStatus;
}

export interface Offer {
  id: number;
  name: string;
  price: number;
  engagement: string;
}

export interface Equipment {
  id: string;
  clientId: string;
  equipment_stock_id : number;
  serialNumber: number;
}

export interface EquipmentStock {
  id: number;
  name: string;
  created: string;
}

// Mock data
export const mockAgent: Agent = {
  id: "agent-001",
  name: "Marie Dubois",
  email: "marie.dubois@formation.fr",
  phone: "+33 6 12 34 56 78",
  role: "Conseiller Commercial",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
};

export const mockClientStatuses: ClientStatus[] = [
  { id: 1, status: "actif", explanation: "" },
  { id: 2, status: "en cours", explanation: "" },
  { id: 3, status: "suspendu", explanation: "Paiement en attente de régularisation." },
  { id: 4, status: "inactif", explanation: "" },
];

export const getClientStatus = (statusId: number): ClientStatus => {
  const clientStatus = mockClientStatuses.find(({ id }) => id === statusId);
  if (!clientStatus) {
    throw new Error(`Statut client introuvable pour l'identifiant ${statusId}`);
  }
  return clientStatus;
};

export const mockClients: Client[] = [
  {
    id: "1",
    clientNumber: "CLI001234",
    firstName: "Jean",
    lastName: "Martin",
    email: "jean.martin@email.fr",
    phone: "+33 6 11 22 33 44",
    address: "15 Rue de la Paix",
    city: "Paris",
    postalCode: "75001",
    department: "75",
    status_id: 1,
    contractType: "Fibre Pro",
    activationDate: "2024-01-15",
    offer_id: 1
  },
  {
    id: "2",
    clientNumber: "CLI001235",
    firstName: "Sophie",
    lastName: "Durand",
    email: "sophie.durand@email.fr",
    phone: "+33 6 22 33 44 55",
    address: "42 Avenue des Champs",
    city: "Lyon",
    postalCode: "69001",
    department: "69",
    status_id: 1,
    contractType: "Fibre Perso",
    activationDate: "2024-02-20",
    offer_id: 2
  },
  {
    id: "3",
    clientNumber: "CLI001236",
    firstName: "Pierre",
    lastName: "Leroy",
    email: "pierre.leroy@email.fr",
    phone: "+33 6 33 44 55 66",
    address: "8 Boulevard Victor Hugo",
    city: "Marseille",
    postalCode: "13001",
    department: "13",
    status_id: 2,
    contractType: "ADSL",
    activationDate: "2024-03-10",
    offer_id: 3,
    paiementDate: "2024-03-15",
  },
  {
    id: "4",
    clientNumber: "CLI001237",
    firstName: "Isabelle",
    lastName: "Bernard",
    email: "isabelle.bernard@email.fr",
    phone: "+33 6 44 55 66 77",
    address: "23 Rue Nationale",
    city: "Lille",
    postalCode: "59000",
    department: "59",
    status_id: 1,
    contractType: "Fibre Pro",
    activationDate: "2024-01-05",
    offer_id: 1,
  },
  {
    id: "5",
    clientNumber: "CLI001238",
    firstName: "Thomas",
    lastName: "Petit",
    email: "thomas.petit@email.fr",
    phone: "+33 6 55 66 77 88",
    address: "56 Cours Mirabeau",
    city: "Bordeaux",
    postalCode: "33000",
    department: "33",
    status_id: 3,
    statusSince: "2026-09-01",
    contractType: "Fibre Perso",
    activationDate: "2023-11-12",
    offer_id: 2,
  },
];

const mockSeedInvoices: Invoice[] = [
  {
    id: "inv-001",
    clientId: "1",
    invoiceNumber: "FAC-2024-001",
    amount: 55.99,
    date: "2024-03-01",
    dueDate: "2024-03-15",
    status: "payée",
    items: [
      {
        id: "item-001",
        description: "Frais de service Fibre Pro",
        quantity: 1,
        unitPrice: 49.99,
        totalPrice: 49.99,
      },
      {
        id: "item-001-option-tv",
        description: "TV+",
        quantity: 1,
        unitPrice: 5,
        totalPrice: 5,
      },
      {
        id: "item-001-option-mobile",
        description: "Appels illimités mobiles",
        quantity: 1,
        unitPrice: 8,
        totalPrice: 8,
      },
      {
        id: "item-001-option-ip",
        description: "IP fixe",
        quantity: 1,
        unitPrice: 3,
        totalPrice: 3,
      },
      {
        id: "item-001-discount",
        description: "Remise promotionnelle",
        quantity: 1,
        unitPrice: -10,
        totalPrice: -10,
      },
    ],
    subtotal: 55.99,
    taxRate: 20,
    taxAmount: 11.198,
    notes: "Paiement effectué via carte bancaire.",
    paymentMethod: "Carte bancaire",
    paymentDate: "2024-03-15",
  },
  {
    id: "inv-002",
    clientId: "1",
    invoiceNumber: "FAC-2024-002",
    amount: 55.99,
    date: "2024-02-01",
    dueDate: "2024-02-15",
    status: "payée",
    items: [
      {
        id: "item-002",
        description: "Frais de service Fibre Pro",
        quantity: 1,
        unitPrice: 49.99,
        totalPrice: 49.99,
      },
      {
        id: "item-002-option-tv",
        description: "TV+",
        quantity: 1,
        unitPrice: 5,
        totalPrice: 5,
      },
      {
        id: "item-002-option-mobile",
        description: "Appels illimités mobiles",
        quantity: 1,
        unitPrice: 8,
        totalPrice: 8,
      },
      {
        id: "item-002-option-ip",
        description: "IP fixe",
        quantity: 1,
        unitPrice: 3,
        totalPrice: 3,
      },
      {
        id: "item-002-discount",
        description: "Remise promotionnelle",
        quantity: 1,
        unitPrice: -10,
        totalPrice: -10,
      },
    ],
    subtotal: 55.99,
    taxRate: 20,
    taxAmount: 11.198,
    notes: "Paiement effectué via carte bancaire.",
    paymentMethod: "Carte bancaire",
    paymentDate: "2024-02-15",
  },
  {
    id: "inv-003",
    clientId: "2",
    invoiceNumber: "FAC-2024-003",
    amount: 34.99,
    date: "2024-03-01",
    dueDate: "2024-03-15",
    status: "en attente",
    items: [
      {
        id: "item-003",
        description: "Frais de service Fibre Perso",
        quantity: 1,
        unitPrice: 39.99,
        totalPrice: 39.99,
      },
      {
        id: "item-003-option-1",
        description: "TV Essentiel",
        quantity: 1,
        unitPrice: 5,
        totalPrice: 5,
      },
      {
        id: "item-003-discount",
        description: "Remise promotionnelle",
        quantity: 1,
        unitPrice: -10,
        totalPrice: -10,
      },
    ],
    subtotal: 34.99,
    taxRate: 20,
    taxAmount: 6.998,
  },
  {
    id: "inv-004",
    clientId: "3",
    invoiceNumber: "FAC-2024-004",
    amount: 31.99,
    date: "2024-02-15",
    dueDate: "2024-03-01",
    status: "payée",
    items: [
      {
        id: "item-004",
        description: "Frais de service ADSL",
        quantity: 1,
        unitPrice: 29.99,
        totalPrice: 29.99,
      },
      {
        id: "item-004-option-calls",
        description: "Appels vers fixes",
        quantity: 1,
        unitPrice: 2,
        totalPrice: 2,
      },
    ],
    subtotal: 31.99,
    taxRate: 20,
    taxAmount: 6.398,
  },
];

export const mockActivations: Activation[] = [
  {
    id: "act-001",
    clientId: "3",
    serviceType: "ADSL",
    requestDate: "2024-03-05",
    scheduledDate: "2024-03-20",
    status: "en cours",
    technician: "Marc Lefebvre",
  },
  {
    id: "act-002",
    clientId: "1",
    serviceType: "Fibre Pro",
    requestDate: "2024-01-10",
    scheduledDate: "2024-01-15",
    status: "terminée",
    technician: "Julie Moreau",
  },
];

export const mockClientInterventions: ClientIntervention[] = [
  {
    id: "int-001",
    clientId: "1",
    activationId: "act-002",
    motif: "raccordement",
    interventionType: "maintenance",
    technician: "Julie Moreau",
    scheduledDate: "2026-11-28T13:00:00",
    completedAt: "2026-11-28T14:12:00",
    status: "terminée",
    postInterventionStatus: "ok",
    comment: "Vérification d’une baisse intermittente du débit signalée par le client.",
    createdAt: "2026-11-20T09:30:00",
    updatedAt: "2026-11-28T14:12:00",
  },
  {
    id: "int-002",
    clientId: "1",
    activationId: null,
    motif: "dépannage",
    interventionType: "depannage",
    technician: "Marc Lefebvre",
    scheduledDate: "2026-12-23T09:00:00",
    completedAt: null,
    status: "planifié",
    postInterventionStatus: null,
    comment: "",
    createdAt: "2026-12-18T10:15:00",
    updatedAt: "2026-12-18T10:15:00",
  },
  {
    id: "int-003",
    clientId: "2",
    activationId: null,
    motif: "déménagement",
    interventionType: "demenagement",
    technician: "Sophie Bernard",
    scheduledDate: "2026-10-14T08:30:00",
    completedAt: "2026-10-14T11:05:00",
    status: "terminée",
    postInterventionStatus: "ok",
    comment: "Raccordement réalisé à la nouvelle adresse et accès vérifié.",
    createdAt: "2026-10-01T14:20:00",
    updatedAt: "2026-10-14T11:05:00",
  },
  {
    id: "int-004",
    clientId: "3",
    activationId: "act-001",
    motif: "raccordement",
    interventionType: "activation",
    technician: "Marc Lefebvre",
    scheduledDate: "2026-12-19T10:00:00",
    completedAt: null,
    status: "en cours",
    postInterventionStatus: null,
    comment: "",
    createdAt: "2026-12-10T08:45:00",
    updatedAt: "2026-12-19T10:00:00",
  },
];

export const mockMovings: Moving[] = [
  {
    id: "mov-001",
    clientId: "1",
    requestDate: "2024-03-01",
    movingDate: "2024-03-18",
    oldAddress: "15 Rue de la Paix",
    oldCity: "Paris",
    oldPostalCode: "75001",
    newAddress: "8 Rue du Midi",
    newCity: "Lyon",
    newPostalCode: "69002",
    status: "en cours",
    notes: "Accès difficile, interphone code 3842.",
    steps: [
      { id: "s1", label: "Demande reçue", description: "La demande de déménagement a été enregistrée et validée par le service.", status: "done" },
      { id: "s2", label: "Vérification zone de couverture", description: "Contrôle de l'éligibilité de la nouvelle adresse à l'offre souscrite.", status: "done" },
      { id: "s3", label: "Portage de la ligne", description: "Migration technique de la ligne vers le nouveau point de livraison.", status: "in_progress" },
      { id: "s4", label: "Activation sur nouvelle adresse", description: "Test de la connexion et validation de la synchronisation sur le nouveau site.", status: "pending" },
    ],
  },
  {
    id: "mov-002",
    clientId: "2",
    requestDate: "2024-02-20",
    movingDate: "2024-03-05",
    oldAddress: "42 Avenue Victor Hugo",
    oldCity: "Lyon",
    oldPostalCode: "69001",
    newAddress: "3 Impasse des Lilas",
    newCity: "Bordeaux",
    newPostalCode: "33000",
    status: "terminé",
    steps: [
      { id: "s1", label: "Demande reçue", description: "La demande de déménagement a été enregistrée et validée par le service.", status: "done" },
      { id: "s2", label: "Vérification zone de couverture", description: "Contrôle de l'éligibilité de la nouvelle adresse à l'offre souscrite.", status: "done" },
      { id: "s3", label: "Portage de la ligne", description: "Migration technique de la ligne vers le nouveau point de livraison.", status: "done" },
      { id: "s4", label: "Activation sur nouvelle adresse", description: "Test de la connexion et validation de la synchronisation sur le nouveau site.", status: "done" },
    ],
  },
  {
    id: "mov-003",
    clientId: "3",
    requestDate: "2024-03-10",
    movingDate: "2024-03-28",
    oldAddress: "7 Rue Nationale",
    oldCity: "Marseille",
    oldPostalCode: "13001",
    newAddress: "22 Boulevard Gambetta",
    newCity: "Toulouse",
    newPostalCode: "31000",
    status: "planifié",
    steps: [
      { id: "s1", label: "Demande reçue", description: "La demande de déménagement a été enregistrée et validée par le service.", status: "done" },
      { id: "s2", label: "Vérification zone de couverture", description: "Contrôle de l'éligibilité de la nouvelle adresse à l'offre souscrite.", status: "in_progress" },
      { id: "s3", label: "Portage de la ligne", description: "Migration technique de la ligne vers le nouveau point de livraison.", status: "pending" },
      { id: "s4", label: "Activation sur nouvelle adresse", description: "Test de la connexion et validation de la synchronisation sur le nouveau site.", status: "pending" },
    ],
  },
  {
    id: "mov-004",
    clientId: "4",
    requestDate: "2024-02-10",
    movingDate: "2024-02-25",
    oldAddress: "18 Rue Pasteur",
    oldCity: "Nice",
    oldPostalCode: "06000",
    newAddress: "5 Allée des Roses",
    newCity: "Nantes",
    newPostalCode: "44000",
    status: "annulé",
    notes: "Client a finalement annulé son déménagement.",
    steps: [
      { id: "s1", label: "Demande reçue", description: "La demande de déménagement a été enregistrée et validée par le service.", status: "done" },
      { id: "s2", label: "Vérification zone de couverture", description: "Contrôle de l'éligibilité de la nouvelle adresse à l'offre souscrite.", status: "failed" },
      { id: "s3", label: "Portage de la ligne", description: "Migration technique de la ligne vers le nouveau point de livraison.", status: "pending" },
      { id: "s4", label: "Activation sur nouvelle adresse", description: "Test de la connexion et validation de la synchronisation sur le nouveau site.", status: "pending" },
    ],
  },
];

export const mockTerminations: Termination[] = [
  {
    id: "ter-001",
    clientId: "1",
    requestDate: "2024-03-10",
    terminationDate: "2024-03-20",
    reason: "Passage à un concurrent",
    returnEquipment: true,
    status: "en cours",
    comments: "Client insatisfait du débit. A essayé plusieurs fois de joindre le SAV.",
    steps: [
      { id: "s1", label: "Demande enregistrée", description: "La demande de résiliation a été reçue et enregistrée dans le système.", status: "done" },
      { id: "s2", label: "Vérification du préavis", description: "Contrôle du respect du préavis de 10 jours et des conditions contractuelles.", status: "done" },
      { id: "s3", label: "Retour du matériel", description: "Envoi du kit de retour au client et suivi de la réception de la box et du décodeur.", status: "in_progress" },
      { id: "s4", label: "Clôture du compte", description: "Désactivation de la ligne, édition de la facture de solde et fermeture du dossier client.", status: "pending" },
    ],
  },
  {
    id: "ter-002",
    clientId: "2",
    requestDate: "2024-02-15",
    terminationDate: "2024-02-25",
    reason: "Déménagement hors zone de couverture",
    returnEquipment: true,
    status: "terminée",
    steps: [
      { id: "s1", label: "Demande enregistrée", description: "La demande de résiliation a été reçue et enregistrée dans le système.", status: "done" },
      { id: "s2", label: "Vérification du préavis", description: "Contrôle du respect du préavis de 10 jours et des conditions contractuelles.", status: "done" },
      { id: "s3", label: "Retour du matériel", description: "Envoi du kit de retour au client et suivi de la réception de la box et du décodeur.", status: "done" },
      { id: "s4", label: "Clôture du compte", description: "Désactivation de la ligne, édition de la facture de solde et fermeture du dossier client.", status: "done" },
    ],
  },
  {
    id: "ter-003",
    clientId: "3",
    requestDate: "2024-03-18",
    terminationDate: "2024-04-01",
    reason: "Tarif trop élevé",
    returnEquipment: false,
    status: "en cours",
    comments: "Client souhaite conserver son numéro de téléphone.",
    steps: [
      { id: "s1", label: "Demande enregistrée", description: "La demande de résiliation a été reçue et enregistrée dans le système.", status: "done" },
      { id: "s2", label: "Vérification du préavis", description: "Contrôle du respect du préavis de 10 jours et des conditions contractuelles.", status: "in_progress" },
      { id: "s3", label: "Retour du matériel", description: "Envoi du kit de retour au client et suivi de la réception de la box et du décodeur.", status: "pending" },
      { id: "s4", label: "Clôture du compte", description: "Désactivation de la ligne, édition de la facture de solde et fermeture du dossier client.", status: "pending" },
    ],
  },
  {
    id: "ter-004",
    clientId: "4",
    requestDate: "2024-01-20",
    terminationDate: "2024-02-01",
    reason: "Plus besoin du service",
    returnEquipment: false,
    status: "annulée",
    comments: "Le client a finalement décidé de maintenir son contrat suite à une remise commerciale.",
    steps: [
      { id: "s1", label: "Demande enregistrée", description: "La demande de résiliation a été reçue et enregistrée dans le système.", status: "done" },
      { id: "s2", label: "Vérification du préavis", description: "Contrôle du respect du préavis de 10 jours et des conditions contractuelles.", status: "done" },
      { id: "s3", label: "Retour du matériel", description: "Envoi du kit de retour au client et suivi de la réception de la box et du décodeur.", status: "failed" },
      { id: "s4", label: "Clôture du compte", description: "Désactivation de la ligne, édition de la facture de solde et fermeture du dossier client.", status: "pending" },
    ],
  },
];

export const mockMessages: Message[] = [
  {
    id: "msg-001",
    clientId: "1",
    agentId: "agent-001",
    content: "Bonjour, j'ai une question sur ma facture.",
    timestamp: "2024-03-25T10:30:00",
    sender: "client",
  },
  {
    id: "msg-002",
    clientId: "1",
    agentId: "agent-001",
    content: "Bonjour M. Martin, je suis là pour vous aider. Quelle est votre question ?",
    timestamp: "2024-03-25T10:32:00",
    sender: "agent",
  },
  {
    id: "msg-003",
    clientId: "2",
    agentId: "agent-001",
    content: "Je souhaite changer mon forfait.",
    timestamp: "2024-03-26T14:15:00",
    sender: "client",
  },
];

export const mockOffers: Offer[] = [
  {
    id: 1,
    name: "Fibre Pro",
    price: 49.99,
    engagement: "24 mois",
  },
  {
    id: 2,
    name: "Fibre Perso",
    price: 39.99,
    engagement: "12 mois",
  },
  {
    id: 3,
    name: "ADSL",
    price: 29.99,
    engagement: "Sans engagement",
  },
];

export const mockOfferOptionCategories: OfferOptionCategory[] = [
  { id: "serie", label: "Série" },
  { id: "divertissement", label: "Divertissement" },
  { id: "securite", label: "Sécurité" },
  { id: "fonctionnalite-base", label: "Fonctionnalité de base" },
];

export const mockActivationProcedures: ProcedureStep[] = [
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

export const mockOfferOptions: OfferOption[] = [
  { id: "opt-series", name: "Pass Séries", category: "serie", price: 7.99 },
  { id: "opt-tv-plus", name: "TV+", category: "divertissement", price: 5 },
  { id: "opt-tv", name: "TV Essentiel", category: "divertissement", price: 5 },
  { id: "opt-security", name: "Protection Internet", category: "securite", price: 3.99 },
  { id: "opt-mobile", name: "Appels illimités mobiles", category: "fonctionnalite-base", price: 8 },
  { id: "opt-ip", name: "IP fixe", category: "fonctionnalite-base", price: 3 },
  { id: "opt-fixed-calls", name: "Appels vers fixes", category: "fonctionnalite-base", price: 0 },
];

export const mockClientOptions: ClientOfferOption[] = [
  { id: "client-opt-001", clientId: "1", offerId: 1, optionId: "opt-tv-plus", monthlyPrice: 5 },
  { id: "client-opt-002", clientId: "1", offerId: 1, optionId: "opt-mobile", monthlyPrice: 8 },
  { id: "client-opt-003", clientId: "1", offerId: 1, optionId: "opt-ip", monthlyPrice: 3 },
  { id: "client-opt-004", clientId: "2", offerId: 2, optionId: "opt-tv", monthlyPrice: 5 },
  { id: "client-opt-005", clientId: "2", offerId: 2, optionId: "opt-fixed-calls", monthlyPrice: 0 },
  { id: "client-opt-006", clientId: "3", offerId: 3, optionId: "opt-fixed-calls", monthlyPrice: 2 },
  { id: "client-opt-007", clientId: "4", offerId: 1, optionId: "opt-tv-plus", monthlyPrice: 5 },
  { id: "client-opt-008", clientId: "4", offerId: 1, optionId: "opt-mobile", monthlyPrice: 8 },
  { id: "client-opt-009", clientId: "4", offerId: 1, optionId: "opt-ip", monthlyPrice: 3 },
  { id: "client-opt-010", clientId: "5", offerId: 2, optionId: "opt-tv", monthlyPrice: 5 },
  { id: "client-opt-011", clientId: "5", offerId: 2, optionId: "opt-fixed-calls", monthlyPrice: 0 },
];

export const mockEquipments: Equipment[] = [
  { id: "eq-001", clientId: "1", equipment_stock_id : 1 , serialNumber: 1234567890 },
  { id: "eq-002", clientId: "1", equipment_stock_id : 3 , serialNumber: 987654321 },
  { id: "eq-003", clientId: "2", equipment_stock_id : 2 , serialNumber: 456789123 },
  { id: "eq-004", clientId: "3", equipment_stock_id : 4 , serialNumber: 321654987 },
  { id: "eq-005", clientId: "4", equipment_stock_id : 1 , serialNumber: 654321987 },
  { id: "eq-006", clientId: "4", equipment_stock_id : 5 , serialNumber: 987321654 },
  { id: "eq-007", clientId: "5", equipment_stock_id : 2 , serialNumber: 789456123 },
];

export const mockEquipmentStock: EquipmentStock[] = [
  { id: 1, name: "M-BOX 7", created: "2026-01-15T09:00:00.000Z" },
  { id: 2, name: "M-BOX 6", created: "2026-01-15T09:15:00.000Z" },
  { id: 3, name: "Décodeur TV UHD", created: "2026-01-15T09:30:00.000Z" },
  { id: 4, name: "Modem ADSL", created: "2026-01-15T09:45:00.000Z" },
  { id: 5, name: "Répéteur Wi-Fi", created: "2026-01-15T10:00:00.000Z" },
];



export const mockDiscounts: Discount[] = [
  {
    id: "disc-001",
    clientId: "1",
    discountId: "fidel",
    label: "Remise fidélisation",
    amount: 5,
    validity: 12,
    reason: "Client fidèle depuis plus de 2 ans",
    dateAjout: "2026-06-01",
    agentId: "agent-001",
  },
  {
    id: "disc-002",
    clientId: "1",
    discountId: "promo",
    label: "Remise promotionnelle",
    amount: 10,
    validity: 6,
    dateAjout: "2024-01-15",
    agentId: "agent-001",
  },
  {
    id: "disc-003",
    clientId: "2",
    discountId: "promo",
    label: "Remise promotionnelle",
    amount: 10,
    validity: 12,
    reason: "Offre de bienvenue prolongée",
    dateAjout: "2026-03-01",
    agentId: "agent-001",
  },
  {
    id: "disc-004",
    clientId: "3",
    discountId: "fidel",
    label: "Remise fidélisation",
    amount: 5,
    validity: 12,
    dateAjout: "2026-11-01",
    agentId: "agent-001",
  },
  {
    id: "disc-005",
    clientId: "4",
    discountId: "excep",
    label: "Remise exceptionnelle",
    amount: 20,
    validity: 6,
    reason: "Rétention après demande de résiliation",
    dateAjout: "2026-07-01",
    agentId: "agent-001",
  },
  {
    id: "disc-006",
    clientId: "5",
    discountId: "fidel",
    label: "Remise fidélisation",
    amount: 5,
    validity: 6,
    dateAjout: "2025-01-10",
    agentId: "agent-001",
  },
];

export const mockCommercialGestures: CommercialGesture[] = [
  {
    id: "gest-001",
    clientId: "1",
    gestureType: "avoir",
    amount: 15,
    reason: "Geste de rétention suite à une coupure réseau",
    description: "Avoir appliqué sur la prochaine facture.",
    dateAjout: "2026-10-02",
    agentId: "agent-001",
  },
  {
    id: "gest-002",
    clientId: "2",
    gestureType: "mois-offert",
    reason: "Mois offert pour fidélisation",
    dateAjout: "2026-04-12",
    agentId: "agent-001",
  },
  {
    id: "gest-003",
    clientId: "4",
    gestureType: "frais-annules",
    amount: 49.99,
    reason: "Annulation des frais de mise en service",
    dateAjout: "2026-02-18",
    agentId: "agent-001",
  },
  {
    id: "gest-004",
    clientId: "5",
    gestureType: "remise-ponctuelle",
    amount: 10,
    reason: "Compensation suite à un incident technique",
    dateAjout: "2026-08-20",
    agentId: "agent-001",
  },
];

export const mockInvoices: Invoice[] = [...mockSeedInvoices, ...mockGeneratedInvoices]
  .sort((left, right) => right.date.localeCompare(left.date));