import { useState, type FormEvent } from 'react';
import { EmergencyBanner } from '../components/EmergencyBanner';
import type { NavigateFn } from '../types';

interface PrendreContactPageProps {
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

interface ContactFormErrors {
  name?: boolean;
  phone?: boolean;
  reason?: boolean;
  message?: boolean;
}

export function PrendreContactPage({ onNavigate, onCallTrigger }: PrendreContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactFormErrors = {
      name: name.trim().length < 2,
      phone: phone.replace(/\D/g, '').length < 8,
      reason: reason === '',
      message: message.trim().length < 5,
    };

    setErrors(nextErrors);

    if (!nextErrors.name && !nextErrors.phone && !nextErrors.reason && !nextErrors.message) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setReason('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-surface border border-outline-variant text-primary">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              contact_phone
            </span>
            <span className="font-label text-label-md">Coordonnées et accès</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Prendre Contact
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Retrouvez les coordonnées du Cabinet d&apos;Urgences Médicales Dr Ouzeri à Boufarik ou adressez une
            demande d&apos;information administrative générale.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="infos-pratiques" className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Info, Hours, WhatsApp, Map */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Phone & Address Card */}
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-outline uppercase tracking-wider">Téléphone</span>
                  <a
                    href="tel:0669948309"
                    onClick={onCallTrigger}
                    className="font-mono text-title-lg text-primary hover:text-secondary tabular-nums"
                  >
                    0669 94 83 09
                  </a>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Appel direct vers l&apos;accueil du cabinet.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md pt-gutter-md border-t border-outline-variant">
                <div className="w-10 h-10 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-outline uppercase tracking-wider">Adresse</span>
                  <p className="font-headline text-title-md text-primary">
                    83, Rue Si Ben Youcef
                    <br />
                    Boufarik, Blida, Algérie.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md pt-gutter-md border-t border-outline-variant">
                <div className="w-10 h-10 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-outline uppercase tracking-wider">
                    Horaires d&apos;ouverture
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Horaires d&apos;ouverture à confirmer directement auprès du cabinet avant tout déplacement.
                  </p>
                </div>
              </div>

              {/* Conditional WhatsApp Button */}
              <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
                <a
                  href="tel:0669948309"
                  onClick={onCallTrigger}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-surface border border-primary text-primary hover:bg-primary-container font-label text-label-md transition-colors duration-150"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>Contacter via WhatsApp (si disponible)</span>
                </a>
                <p className="font-body text-body-sm text-outline">
                  Canal WhatsApp activé uniquement sous réserve de confirmation par le cabinet.
                </p>
              </div>
            </div>

            {/* Google Maps Card */}
            <div id="localisation" className="bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col">
              <div className="bg-primary-container px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm border-b border-outline-variant">
                <div className="w-12 h-12 rounded-full bg-surface border border-outline-variant text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    pin_drop
                  </span>
                </div>
                <h2 className="font-headline text-title-md text-primary">Localisation Google Maps</h2>
                <p className="font-body text-body-sm text-on-primary-container max-w-xs">
                  83, Rue Si Ben Youcef, Boufarik, Blida, Algérie
                </p>
              </div>
              <div className="p-gutter-md bg-surface flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-outline">Boufarik, Blida</span>
                <a
                  href="https://maps.google.com/?q=83+Rue+Si+Ben+Youcef+Boufarik+Blida+Algerie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-secondary-hover"
                >
                  <span>Ouvrir dans Maps</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Administrative Contact Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-primary">Formulaire de contact</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Réservé aux demandes d&apos;informations administratives générales.
              </p>
            </div>

            {/* Sensitive data warning */}
            <div
              role="alert"
              className="flex items-start gap-gutter-md rounded-md bg-primary-container border border-outline-variant p-gutter-md text-on-primary-container"
            >
              <span className="material-symbols-outlined text-primary shrink-0 mt-0.5" aria-hidden="true">
                privacy_tip
              </span>
              <span className="font-body text-body-sm">
                Merci de ne communiquer aucune information médicale sensible ou confidentielle via ce formulaire.
              </span>
            </div>

            {submitted ? (
              <div
                id="contact-success"
                role="status"
                className="flex flex-col gap-gutter-md rounded-md bg-success-container border border-outline-variant p-gutter-lg text-on-success-container"
              >
                <div className="flex items-start gap-gutter-md">
                  <span className="material-symbols-outlined text-success shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-md">Demande envoyée</h3>
                    <p className="font-body text-body-md">
                      Votre message administratif a bien été enregistré. Notre équipe vous répondra dans les meilleurs
                      délais par téléphone.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                  <a
                    href="#accueil"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('accueil');
                    }}
                    className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors duration-150"
                  >
                    Retour à l&apos;accueil
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low transition-colors duration-150"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Nom complet *</span>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                    }}
                    aria-invalid={errors.name ? 'true' : undefined}
                    placeholder="Votre nom et prénom"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.name && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez indiquer votre nom complet.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Numéro de téléphone *</span>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    placeholder="06 XX XX XX XX"
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.phone && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez saisir un numéro de téléphone valide.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">
                    Motif de contact (demande administrative générale) *
                  </span>
                  <select
                    id="c-reason"
                    name="reason"
                    required
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      if (errors.reason) setErrors((prev) => ({ ...prev, reason: false }));
                    }}
                    aria-invalid={errors.reason ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="">Sélectionner un motif</option>
                    <option value="info">Demande d&apos;information générale</option>
                    <option value="horaires">Confirmation des horaires et accès</option>
                    <option value="administratif">Question administrative</option>
                  </select>
                  {errors.reason && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez sélectionner un motif de contact.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Message *</span>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                    }}
                    aria-invalid={errors.message ? 'true' : undefined}
                    placeholder="Votre question administrative..."
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.message && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez rédiger votre message.
                    </span>
                  )}
                </label>

                <div className="pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150"
                  >
                    <span className="font-label text-label-lg">Envoyer ma demande</span>
                  </button>
                  <a
                    href="#demande-rendez-vous"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('demande-rendez-vous');
                    }}
                    className="font-label text-label-md text-secondary hover:text-secondary-hover"
                  >
                    Ou demander un rendez-vous →
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <EmergencyBanner onCallTrigger={onCallTrigger} />
    </>
  );
}
