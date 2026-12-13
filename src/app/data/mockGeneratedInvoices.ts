import type { Invoice } from "./mockData";

export const mockGeneratedInvoices: Invoice[] = [
  {
    "id": "inv-1-2026-12",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-12-01",
    "dueDate": "2026-12-15",
    "status": "en attente",
    "items": [
      {
        "id": "1-2026-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-12-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-043"
  },
  {
    "id": "inv-2-2026-12",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-12-01",
    "dueDate": "2026-12-15",
    "status": "en attente",
    "items": [
      {
        "id": "2-2026-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-12-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-044"
  },
  {
    "id": "inv-4-2026-12",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-12-01",
    "dueDate": "2026-12-15",
    "status": "en attente",
    "items": [
      {
        "id": "4-2026-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-12-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-045"
  },
  {
    "id": "inv-1-2026-11",
    "clientId": "1",
    "amount": 45.99,
    "date": "2026-11-01",
    "dueDate": "2026-11-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-11-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      },
      {
        "id": "1-2026-11-01-gesture-gest-001",
        "description": "Geste commercial : Geste de rétention suite à une coupure réseau",
        "quantity": 1,
        "unitPrice": -15,
        "totalPrice": -15
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-040"
  },
  {
    "id": "inv-2-2026-11",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-11-01",
    "dueDate": "2026-11-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-11-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-041"
  },
  {
    "id": "inv-4-2026-11",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-11-01",
    "dueDate": "2026-11-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-11-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-042"
  },
  {
    "id": "inv-1-2026-10",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-10-01",
    "dueDate": "2026-10-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-10-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-037"
  },
  {
    "id": "inv-2-2026-10",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-10-01",
    "dueDate": "2026-10-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-10-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-10-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-10-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-10-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-038"
  },
  {
    "id": "inv-4-2026-10",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-10-01",
    "dueDate": "2026-10-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-10-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-039"
  },
  {
    "id": "inv-1-2026-09",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-09-01",
    "dueDate": "2026-09-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-09-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-033"
  },
  {
    "id": "inv-2-2026-09",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-09-01",
    "dueDate": "2026-09-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-09-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-034"
  },
  {
    "id": "inv-4-2026-09",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-09-01",
    "dueDate": "2026-09-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-09-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-035"
  },
  {
    "id": "inv-5-2026-09",
    "clientId": "5",
    "amount": 34.99,
    "date": "2026-09-01",
    "dueDate": "2026-09-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2026-09-01-gesture-gest-004",
        "description": "Geste commercial : Compensation suite à un incident technique",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-036"
  },
  {
    "id": "inv-1-2026-08",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-08-01",
    "dueDate": "2026-08-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-08-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-029"
  },
  {
    "id": "inv-2-2026-08",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-08-01",
    "dueDate": "2026-08-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-08-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-030"
  },
  {
    "id": "inv-4-2026-08",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-08-01",
    "dueDate": "2026-08-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-08-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-031"
  },
  {
    "id": "inv-5-2026-08",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-08-01",
    "dueDate": "2026-08-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-032"
  },
  {
    "id": "inv-1-2026-07",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-07-01",
    "dueDate": "2026-07-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-07-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-025"
  },
  {
    "id": "inv-2-2026-07",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-07-01",
    "dueDate": "2026-07-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-07-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-026"
  },
  {
    "id": "inv-4-2026-07",
    "clientId": "4",
    "amount": 45.99,
    "date": "2026-07-01",
    "dueDate": "2026-07-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "4-2026-07-01-discount-disc-005",
        "description": "Remise exceptionnelle",
        "quantity": 1,
        "unitPrice": -20,
        "totalPrice": -20
      }
    ],
    "subtotal": 45.99,
    "taxRate": 20,
    "taxAmount": 9.2,
    "discount": 20,
    "invoiceNumber": "FAC-2026-027"
  },
  {
    "id": "inv-5-2026-07",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-07-01",
    "dueDate": "2026-07-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-028"
  },
  {
    "id": "inv-1-2026-06",
    "clientId": "1",
    "amount": 60.99,
    "date": "2026-06-01",
    "dueDate": "2026-06-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2026-06-01-discount-disc-001",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 60.99,
    "taxRate": 20,
    "taxAmount": 12.2,
    "discount": 5,
    "invoiceNumber": "FAC-2026-021"
  },
  {
    "id": "inv-2-2026-06",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-06-01",
    "dueDate": "2026-06-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-06-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-022"
  },
  {
    "id": "inv-4-2026-06",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-06-01",
    "dueDate": "2026-06-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-023"
  },
  {
    "id": "inv-5-2026-06",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-06-01",
    "dueDate": "2026-06-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-024"
  },
  {
    "id": "inv-1-2026-05",
    "clientId": "1",
    "amount": 65.99,
    "date": "2026-05-01",
    "dueDate": "2026-05-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-017"
  },
  {
    "id": "inv-2-2026-05",
    "clientId": "2",
    "amount": 0,
    "date": "2026-05-01",
    "dueDate": "2026-05-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-05-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      },
      {
        "id": "2-2026-05-01-gesture-gest-002",
        "description": "Mois offert",
        "quantity": 1,
        "unitPrice": -34.99,
        "totalPrice": -34.99
      }
    ],
    "subtotal": 0,
    "taxRate": 20,
    "taxAmount": 0,
    "discount": 44.99,
    "invoiceNumber": "FAC-2026-018"
  },
  {
    "id": "inv-4-2026-05",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-05-01",
    "dueDate": "2026-05-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-019"
  },
  {
    "id": "inv-5-2026-05",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-05-01",
    "dueDate": "2026-05-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-020"
  },
  {
    "id": "inv-1-2026-04",
    "clientId": "1",
    "amount": 65.99,
    "date": "2026-04-01",
    "dueDate": "2026-04-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-013"
  },
  {
    "id": "inv-2-2026-04",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-04-01",
    "dueDate": "2026-04-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-04-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-014"
  },
  {
    "id": "inv-4-2026-04",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-04-01",
    "dueDate": "2026-04-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-015"
  },
  {
    "id": "inv-5-2026-04",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-04-01",
    "dueDate": "2026-04-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-016"
  },
  {
    "id": "inv-1-2026-03",
    "clientId": "1",
    "amount": 65.99,
    "date": "2026-03-01",
    "dueDate": "2026-03-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-03-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-03-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-03-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-03-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-009"
  },
  {
    "id": "inv-2-2026-03",
    "clientId": "2",
    "amount": 34.99,
    "date": "2026-03-01",
    "dueDate": "2026-03-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-03-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-03-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-03-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "2-2026-03-01-discount-disc-003",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 34.99,
    "taxRate": 20,
    "taxAmount": 7,
    "discount": 10,
    "invoiceNumber": "FAC-2026-010"
  },
  {
    "id": "inv-4-2026-03",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-03-01",
    "dueDate": "2026-03-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-03-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-03-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-03-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-03-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-011"
  },
  {
    "id": "inv-5-2026-03",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-03-01",
    "dueDate": "2026-03-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-03-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-03-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-03-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-012"
  },
  {
    "id": "inv-1-2026-02",
    "clientId": "1",
    "amount": 65.99,
    "date": "2026-02-01",
    "dueDate": "2026-02-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-02-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-02-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-02-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-02-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-005"
  },
  {
    "id": "inv-2-2026-02",
    "clientId": "2",
    "amount": 44.99,
    "date": "2026-02-01",
    "dueDate": "2026-02-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-006"
  },
  {
    "id": "inv-4-2026-02",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-02-01",
    "dueDate": "2026-02-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-02-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-02-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-02-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-02-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-007"
  },
  {
    "id": "inv-5-2026-02",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-02-01",
    "dueDate": "2026-02-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-008"
  },
  {
    "id": "inv-1-2026-01",
    "clientId": "1",
    "amount": 65.99,
    "date": "2026-01-01",
    "dueDate": "2026-01-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2026-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2026-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2026-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2026-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-001"
  },
  {
    "id": "inv-2-2026-01",
    "clientId": "2",
    "amount": 44.99,
    "date": "2026-01-01",
    "dueDate": "2026-01-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2026-01-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2026-01-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2026-01-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-002"
  },
  {
    "id": "inv-4-2026-01",
    "clientId": "4",
    "amount": 65.99,
    "date": "2026-01-01",
    "dueDate": "2026-01-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2026-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2026-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2026-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2026-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2026-003"
  },
  {
    "id": "inv-5-2026-01",
    "clientId": "5",
    "amount": 44.99,
    "date": "2026-01-01",
    "dueDate": "2026-01-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2026-01-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2026-01-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2026-01-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2026-004"
  },
  {
    "id": "inv-1-2025-12",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-12-01",
    "dueDate": "2025-12-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-045"
  },
  {
    "id": "inv-2-2025-12",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-12-01",
    "dueDate": "2025-12-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-046"
  },
  {
    "id": "inv-4-2025-12",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-12-01",
    "dueDate": "2025-12-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-047"
  },
  {
    "id": "inv-5-2025-12",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-12-01",
    "dueDate": "2025-12-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-048"
  },
  {
    "id": "inv-1-2025-11",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-11-01",
    "dueDate": "2025-11-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-041"
  },
  {
    "id": "inv-2-2025-11",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-11-01",
    "dueDate": "2025-11-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-042"
  },
  {
    "id": "inv-4-2025-11",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-11-01",
    "dueDate": "2025-11-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-043"
  },
  {
    "id": "inv-5-2025-11",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-11-01",
    "dueDate": "2025-11-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-044"
  },
  {
    "id": "inv-1-2025-10",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-10-01",
    "dueDate": "2025-10-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-037"
  },
  {
    "id": "inv-2-2025-10",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-10-01",
    "dueDate": "2025-10-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-10-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-10-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-10-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-038"
  },
  {
    "id": "inv-4-2025-10",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-10-01",
    "dueDate": "2025-10-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-039"
  },
  {
    "id": "inv-5-2025-10",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-10-01",
    "dueDate": "2025-10-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-10-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-10-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-10-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-040"
  },
  {
    "id": "inv-1-2025-09",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-09-01",
    "dueDate": "2025-09-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-033"
  },
  {
    "id": "inv-2-2025-09",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-09-01",
    "dueDate": "2025-09-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-034"
  },
  {
    "id": "inv-4-2025-09",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-09-01",
    "dueDate": "2025-09-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-035"
  },
  {
    "id": "inv-5-2025-09",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-09-01",
    "dueDate": "2025-09-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-036"
  },
  {
    "id": "inv-1-2025-08",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-08-01",
    "dueDate": "2025-08-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-029"
  },
  {
    "id": "inv-2-2025-08",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-08-01",
    "dueDate": "2025-08-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-030"
  },
  {
    "id": "inv-4-2025-08",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-08-01",
    "dueDate": "2025-08-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-031"
  },
  {
    "id": "inv-5-2025-08",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-08-01",
    "dueDate": "2025-08-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-032"
  },
  {
    "id": "inv-1-2025-07",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-07-01",
    "dueDate": "2025-07-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-025"
  },
  {
    "id": "inv-2-2025-07",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-07-01",
    "dueDate": "2025-07-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-026"
  },
  {
    "id": "inv-4-2025-07",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-07-01",
    "dueDate": "2025-07-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-027"
  },
  {
    "id": "inv-5-2025-07",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-07-01",
    "dueDate": "2025-07-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-07-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-028"
  },
  {
    "id": "inv-1-2025-06",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-06-01",
    "dueDate": "2025-06-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-021"
  },
  {
    "id": "inv-2-2025-06",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-06-01",
    "dueDate": "2025-06-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-022"
  },
  {
    "id": "inv-4-2025-06",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-06-01",
    "dueDate": "2025-06-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-023"
  },
  {
    "id": "inv-5-2025-06",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-06-01",
    "dueDate": "2025-06-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-06-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-024"
  },
  {
    "id": "inv-1-2025-05",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-05-01",
    "dueDate": "2025-05-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-017"
  },
  {
    "id": "inv-2-2025-05",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-05-01",
    "dueDate": "2025-05-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-018"
  },
  {
    "id": "inv-4-2025-05",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-05-01",
    "dueDate": "2025-05-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-019"
  },
  {
    "id": "inv-5-2025-05",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-05-01",
    "dueDate": "2025-05-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-05-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-020"
  },
  {
    "id": "inv-1-2025-04",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-04-01",
    "dueDate": "2025-04-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-013"
  },
  {
    "id": "inv-2-2025-04",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-04-01",
    "dueDate": "2025-04-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-014"
  },
  {
    "id": "inv-4-2025-04",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-04-01",
    "dueDate": "2025-04-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-015"
  },
  {
    "id": "inv-5-2025-04",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-04-01",
    "dueDate": "2025-04-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-04-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-016"
  },
  {
    "id": "inv-1-2025-03",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-03-01",
    "dueDate": "2025-03-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-03-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-03-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-03-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-03-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-009"
  },
  {
    "id": "inv-2-2025-03",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-03-01",
    "dueDate": "2025-03-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-03-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-03-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-03-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-010"
  },
  {
    "id": "inv-4-2025-03",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-03-01",
    "dueDate": "2025-03-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-03-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-03-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-03-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-03-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-011"
  },
  {
    "id": "inv-5-2025-03",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-03-01",
    "dueDate": "2025-03-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-03-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-03-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-03-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-03-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-012"
  },
  {
    "id": "inv-1-2025-02",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-02-01",
    "dueDate": "2025-02-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-02-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-02-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-02-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-02-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-005"
  },
  {
    "id": "inv-2-2025-02",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-02-01",
    "dueDate": "2025-02-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-006"
  },
  {
    "id": "inv-4-2025-02",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-02-01",
    "dueDate": "2025-02-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-02-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-02-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-02-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-02-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-007"
  },
  {
    "id": "inv-5-2025-02",
    "clientId": "5",
    "amount": 39.99,
    "date": "2025-02-01",
    "dueDate": "2025-02-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      },
      {
        "id": "5-2025-02-01-discount-disc-006",
        "description": "Remise fidélisation",
        "quantity": 1,
        "unitPrice": -5,
        "totalPrice": -5
      }
    ],
    "subtotal": 39.99,
    "taxRate": 20,
    "taxAmount": 8,
    "discount": 5,
    "invoiceNumber": "FAC-2025-008"
  },
  {
    "id": "inv-1-2025-01",
    "clientId": "1",
    "amount": 65.99,
    "date": "2025-01-01",
    "dueDate": "2025-01-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2025-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2025-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2025-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2025-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-001"
  },
  {
    "id": "inv-2-2025-01",
    "clientId": "2",
    "amount": 44.99,
    "date": "2025-01-01",
    "dueDate": "2025-01-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2025-01-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2025-01-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2025-01-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-002"
  },
  {
    "id": "inv-4-2025-01",
    "clientId": "4",
    "amount": 65.99,
    "date": "2025-01-01",
    "dueDate": "2025-01-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2025-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2025-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2025-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2025-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2025-003"
  },
  {
    "id": "inv-5-2025-01",
    "clientId": "5",
    "amount": 44.99,
    "date": "2025-01-01",
    "dueDate": "2025-01-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2025-01-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2025-01-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2025-01-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2025-004"
  },
  {
    "id": "inv-1-2024-12",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-12-01",
    "dueDate": "2024-12-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-045"
  },
  {
    "id": "inv-2-2024-12",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-12-01",
    "dueDate": "2024-12-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-046"
  },
  {
    "id": "inv-4-2024-12",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-12-01",
    "dueDate": "2024-12-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-12-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-12-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-12-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-12-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-047"
  },
  {
    "id": "inv-5-2024-12",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-12-01",
    "dueDate": "2024-12-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-048"
  },
  {
    "id": "inv-1-2024-11",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-11-01",
    "dueDate": "2024-11-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-041"
  },
  {
    "id": "inv-2-2024-11",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-11-01",
    "dueDate": "2024-11-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-042"
  },
  {
    "id": "inv-4-2024-11",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-11-01",
    "dueDate": "2024-11-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-11-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-11-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-11-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-11-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-043"
  },
  {
    "id": "inv-5-2024-11",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-11-01",
    "dueDate": "2024-11-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-044"
  },
  {
    "id": "inv-1-2024-10",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-10-01",
    "dueDate": "2024-10-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-037"
  },
  {
    "id": "inv-2-2024-10",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-10-01",
    "dueDate": "2024-10-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-10-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-10-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-10-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-038"
  },
  {
    "id": "inv-4-2024-10",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-10-01",
    "dueDate": "2024-10-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-10-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-10-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-10-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-10-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-039"
  },
  {
    "id": "inv-5-2024-10",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-10-01",
    "dueDate": "2024-10-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-10-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-10-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-10-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-040"
  },
  {
    "id": "inv-1-2024-09",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-09-01",
    "dueDate": "2024-09-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-033"
  },
  {
    "id": "inv-2-2024-09",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-09-01",
    "dueDate": "2024-09-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-034"
  },
  {
    "id": "inv-4-2024-09",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-09-01",
    "dueDate": "2024-09-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-09-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-09-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-09-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-09-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-035"
  },
  {
    "id": "inv-5-2024-09",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-09-01",
    "dueDate": "2024-09-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-09-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-09-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-09-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-036"
  },
  {
    "id": "inv-1-2024-08",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-08-01",
    "dueDate": "2024-08-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-029"
  },
  {
    "id": "inv-2-2024-08",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-08-01",
    "dueDate": "2024-08-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-030"
  },
  {
    "id": "inv-4-2024-08",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-08-01",
    "dueDate": "2024-08-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-08-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-08-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-08-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-08-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-031"
  },
  {
    "id": "inv-5-2024-08",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-08-01",
    "dueDate": "2024-08-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-08-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-08-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-08-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-032"
  },
  {
    "id": "inv-1-2024-07",
    "clientId": "1",
    "amount": 55.99,
    "date": "2024-07-01",
    "dueDate": "2024-07-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2024-07-01-discount-disc-002",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 55.99,
    "taxRate": 20,
    "taxAmount": 11.2,
    "discount": 10,
    "invoiceNumber": "FAC-2024-025"
  },
  {
    "id": "inv-2-2024-07",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-07-01",
    "dueDate": "2024-07-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-026"
  },
  {
    "id": "inv-4-2024-07",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-07-01",
    "dueDate": "2024-07-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-07-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-07-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-07-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-07-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-027"
  },
  {
    "id": "inv-5-2024-07",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-07-01",
    "dueDate": "2024-07-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-07-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-07-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-07-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-028"
  },
  {
    "id": "inv-1-2024-06",
    "clientId": "1",
    "amount": 55.99,
    "date": "2024-06-01",
    "dueDate": "2024-06-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2024-06-01-discount-disc-002",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 55.99,
    "taxRate": 20,
    "taxAmount": 11.2,
    "discount": 10,
    "invoiceNumber": "FAC-2024-021"
  },
  {
    "id": "inv-2-2024-06",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-06-01",
    "dueDate": "2024-06-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-022"
  },
  {
    "id": "inv-4-2024-06",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-06-01",
    "dueDate": "2024-06-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-06-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-06-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-06-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-06-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-023"
  },
  {
    "id": "inv-5-2024-06",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-06-01",
    "dueDate": "2024-06-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-06-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-06-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-06-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-024"
  },
  {
    "id": "inv-1-2024-05",
    "clientId": "1",
    "amount": 55.99,
    "date": "2024-05-01",
    "dueDate": "2024-05-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2024-05-01-discount-disc-002",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 55.99,
    "taxRate": 20,
    "taxAmount": 11.2,
    "discount": 10,
    "invoiceNumber": "FAC-2024-017"
  },
  {
    "id": "inv-2-2024-05",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-05-01",
    "dueDate": "2024-05-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-018"
  },
  {
    "id": "inv-4-2024-05",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-05-01",
    "dueDate": "2024-05-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-05-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-05-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-05-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-05-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-019"
  },
  {
    "id": "inv-5-2024-05",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-05-01",
    "dueDate": "2024-05-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-05-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-05-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-05-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-020"
  },
  {
    "id": "inv-1-2024-04",
    "clientId": "1",
    "amount": 55.99,
    "date": "2024-04-01",
    "dueDate": "2024-04-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      },
      {
        "id": "1-2024-04-01-discount-disc-002",
        "description": "Remise promotionnelle",
        "quantity": 1,
        "unitPrice": -10,
        "totalPrice": -10
      }
    ],
    "subtotal": 55.99,
    "taxRate": 20,
    "taxAmount": 11.2,
    "discount": 10,
    "invoiceNumber": "FAC-2024-013"
  },
  {
    "id": "inv-2-2024-04",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-04-01",
    "dueDate": "2024-04-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-014"
  },
  {
    "id": "inv-4-2024-04",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-04-01",
    "dueDate": "2024-04-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-04-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-04-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-04-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-04-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-015"
  },
  {
    "id": "inv-5-2024-04",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-04-01",
    "dueDate": "2024-04-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-04-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-04-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-04-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-016"
  },
  {
    "id": "inv-4-2024-03",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-03-01",
    "dueDate": "2024-03-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-03-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-03-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-03-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-03-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-011"
  },
  {
    "id": "inv-5-2024-03",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-03-01",
    "dueDate": "2024-03-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-03-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-03-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-03-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-012"
  },
  {
    "id": "inv-2-2024-02",
    "clientId": "2",
    "amount": 44.99,
    "date": "2024-02-01",
    "dueDate": "2024-02-15",
    "status": "payée",
    "items": [
      {
        "id": "2-2024-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "2-2024-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "2-2024-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-008"
  },
  {
    "id": "inv-4-2024-02",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-02-01",
    "dueDate": "2024-02-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-02-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-02-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-02-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-02-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-009"
  },
  {
    "id": "inv-5-2024-02",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-02-01",
    "dueDate": "2024-02-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-02-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-02-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-02-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-010"
  },
  {
    "id": "inv-1-2024-01",
    "clientId": "1",
    "amount": 65.99,
    "date": "2024-01-01",
    "dueDate": "2024-01-15",
    "status": "payée",
    "items": [
      {
        "id": "1-2024-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "1-2024-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "1-2024-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "1-2024-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-005"
  },
  {
    "id": "inv-4-2024-01",
    "clientId": "4",
    "amount": 65.99,
    "date": "2024-01-01",
    "dueDate": "2024-01-15",
    "status": "payée",
    "items": [
      {
        "id": "4-2024-01-01-offer",
        "description": "Fibre Pro",
        "quantity": 1,
        "unitPrice": 49.99,
        "totalPrice": 49.99
      },
      {
        "id": "4-2024-01-01-option-1",
        "description": "TV+",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "4-2024-01-01-option-2",
        "description": "Appels illimités mobiles",
        "quantity": 1,
        "unitPrice": 8,
        "totalPrice": 8
      },
      {
        "id": "4-2024-01-01-option-3",
        "description": "IP fixe",
        "quantity": 1,
        "unitPrice": 3,
        "totalPrice": 3
      }
    ],
    "subtotal": 65.99,
    "taxRate": 20,
    "taxAmount": 13.2,
    "invoiceNumber": "FAC-2024-006"
  },
  {
    "id": "inv-5-2024-01",
    "clientId": "5",
    "amount": 44.99,
    "date": "2024-01-01",
    "dueDate": "2024-01-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2024-01-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2024-01-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2024-01-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2024-007"
  },
  {
    "id": "inv-5-2023-12",
    "clientId": "5",
    "amount": 44.99,
    "date": "2023-12-01",
    "dueDate": "2023-12-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2023-12-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2023-12-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2023-12-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2023-002"
  },
  {
    "id": "inv-5-2023-11",
    "clientId": "5",
    "amount": 44.99,
    "date": "2023-11-01",
    "dueDate": "2023-11-15",
    "status": "payée",
    "items": [
      {
        "id": "5-2023-11-01-offer",
        "description": "Fibre Perso",
        "quantity": 1,
        "unitPrice": 39.99,
        "totalPrice": 39.99
      },
      {
        "id": "5-2023-11-01-option-1",
        "description": "TV Essentiel",
        "quantity": 1,
        "unitPrice": 5,
        "totalPrice": 5
      },
      {
        "id": "5-2023-11-01-option-2",
        "description": "Appels vers fixes",
        "quantity": 1,
        "unitPrice": 0,
        "totalPrice": 0
      }
    ],
    "subtotal": 44.99,
    "taxRate": 20,
    "taxAmount": 9,
    "invoiceNumber": "FAC-2023-001"
  }
];
