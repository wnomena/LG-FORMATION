import { Link, useNavigate } from "react-router";
import { ArrowLeft, Check, ChevronDown, UserPlus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { AddressGeocoder } from "../components/AddressGeocoder";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { mockOffers } from "../data/mockData";
import { useState } from "react";
import type { GeocodedAddress } from "../utils/geocoding";

export function NewClient() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    department: "",
  });
  const [selectedOfferId, setSelectedOfferId] = useState<number | null>(null);
  const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);
  const [offerError, setOfferError] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<GeocodedAddress | null>(null);
  const selectedOffer = mockOffers.find((offer) => offer.id === selectedOfferId);

  const handleAddressChange = (address: GeocodedAddress | null) => {
    setSelectedAddress(address);
    setFormData((current) => ({
      ...current,
      address: address?.address ?? "",
      city: address?.city ?? "",
      postalCode: address?.postalCode ?? "",
      department: address?.department ?? "",
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddress) {
      return;
    }
    if (!selectedOffer) {
      setOfferError("Veuillez choisir une offre.");
      return;
    }
    // Simulate form submission
    alert("Nouveau client créé avec succès pour formation");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/activation">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Nouveau Client</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-blue-600" />
              <CardTitle>Informations du nouveau client</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informations personnelles */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg border-b pb-2">
                  Informations personnelles
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input
                      id="firstName"
                      placeholder="Jean"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      placeholder="Martin"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jean.martin@email.fr"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Adresse */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg border-b pb-2">Adresse</h3>
                <AddressGeocoder idPrefix="client-address" onAddressChange={handleAddressChange} />
              </div>

              {/* Informations du contrat */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg border-b pb-2">
                  Informations du contrat
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="offer-selection">Offre *</Label>
                  <Button
                    id="offer-selection"
                    type="button"
                    variant="outline"
                    aria-haspopup="dialog"
                    aria-expanded={isOfferDialogOpen}
                    onClick={() => setIsOfferDialogOpen(true)}
                    className="w-full justify-between font-normal"
                  >
                    <span>
                      {selectedOffer
                        ? `${selectedOffer.name} - ${selectedOffer.price.toFixed(2)} €/mois`
                        : "Choisir une offre"}
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                  {selectedOffer && (
                    <p className="text-sm text-gray-500">
                      Engagement : {selectedOffer.engagement}
                    </p>
                  )}
                  {offerError && (
                    <p role="alert" className="text-sm text-red-600">
                      {offerError}
                    </p>
                  )}
                </div>
              </div>

              <Dialog
                open={isOfferDialogOpen}
                onOpenChange={setIsOfferDialogOpen}
              >
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Choisir une offre</DialogTitle>
                    <DialogDescription>
                      Sélectionnez l’offre à souscrire pour ce client.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-3">
                    {mockOffers.map((offer) => {
                      const isSelected = selectedOfferId === offer.id;

                      return (
                        <button
                          key={offer.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedOfferId(offer.id);
                            setOfferError("");
                            setIsOfferDialogOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-md border p-4 text-left transition-colors hover:bg-gray-50 ${
                            isSelected
                              ? "border-blue-600 bg-blue-50"
                              : "border-gray-200"
                          }`}
                        >
                          <span>
                            <span className="block font-semibold">
                              {offer.name}
                            </span>
                            <span className="mt-1 block text-sm text-gray-500">
                              {offer.price.toFixed(2)} €/mois · {offer.engagement}
                            </span>
                          </span>
                          {isSelected && (
                            <Check
                              aria-hidden="true"
                              className="h-5 w-5 text-blue-600"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </DialogContent>
              </Dialog>

              {/* Info box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Information:</strong> Le numéro client sera généré
                  automatiquement après la création. Une confirmation sera envoyée
                  par email au client.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <Button type="submit" className="flex-1">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Créer le client
                </Button>
                <Link to="/activation" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">
                    Annuler
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
