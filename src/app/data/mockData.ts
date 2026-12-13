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
  status: "actif" | "inactif" | "suspendu" | "en cours";
  contractType: string;
  activationDate: string;
  offer_id:number;
  paiementDate?: string; // Optional field for payment date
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

export interface OfferOption {
  id: string;
  name: string;
  category: "serie" | "divertissement" | "securite" | "fonctionnalite-base";
  price: number;
}

export interface ClientOfferOption {
  id: string;
  clientId: string;
  offerId: number;
  optionId: string;
  monthlyPrice: number;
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
  name: string;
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
    status: "actif",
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
    status: "actif",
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
    status: "en cours",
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
    status: "actif",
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
    status: "suspendu",
    contractType: "Fibre Perso",
    activationDate: "2023-11-12",
    offer_id: 2,
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: "inv-001",
    clientId: "1",
    invoiceNumber: "FAC-2024-001",
    amount: 49.99,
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
    ],
    subtotal: 49.99,
    taxRate: 20,
    taxAmount: 9.998,
    notes: "Paiement effectué via carte bancaire.",
    paymentMethod: "Carte bancaire",
    paymentDate: "2024-03-15",
  },
  {
    id: "inv-002",
    clientId: "1",
    invoiceNumber: "FAC-2024-002",
    amount: 49.99,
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
    ],
    subtotal: 49.99,
    taxRate: 20,
    taxAmount: 9.998,
    notes: "Paiement effectué via carte bancaire.",
    paymentMethod: "Carte bancaire",
    paymentDate: "2024-02-15",
  },
  {
    id: "inv-003",
    clientId: "2",
    invoiceNumber: "FAC-2024-003",
    amount: 39.99,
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
    ],
    subtotal: 39.99,
    taxRate: 20,
    taxAmount: 7.998,
  },
  {
    id: "inv-004",
    clientId: "3",
    invoiceNumber: "FAC-2024-004",
    amount: 29.99,
    date: "2024-02-15",
    dueDate: "2024-03-01",
    status: "en retard",
    items: [
      {
        id: "item-004",
        description: "Frais de service ADSL",
        quantity: 1,
        unitPrice: 29.99,
        totalPrice: 29.99,
      },
    ],
    subtotal: 29.99,
    taxRate: 20,
    taxAmount: 5.998,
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
  { id: "eq-001", clientId: "1", name: "Livebox 7" },
  { id: "eq-002", clientId: "1", name: "Décodeur TV UHD" },
  { id: "eq-003", clientId: "2", name: "Livebox 6" },
  { id: "eq-004", clientId: "3", name: "Modem ADSL" },
  { id: "eq-005", clientId: "4", name: "Livebox 7" },
  { id: "eq-006", clientId: "4", name: "Répéteur Wi-Fi" },
  { id: "eq-007", clientId: "5", name: "Livebox 6" },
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