import { useState, type FormEvent } from 'react';
import { EmergencyBanner } from '../components/EmergencyBanner';
import type { NavigateFn } from '../types';

interface DemandeRendezVousPageProps {
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

interface RdvFormErrors {
  name?: boolean;
  phone?: boolean;
  date?: boolean;
  slot?: boolean;
  type?: boolean;
}

export function DemandeRendezVousPage({ onNavigate, onCallTrigger }: DemandeRendezVousPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [requestType, setRequestType] = useState('');
  const [errors, setErrors] = useState<RdvFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: RdvFormErrors = {
      name: name.trim().length < 2,
      phone: phone.replace(/\D/g, '').length < 8,
      date: date === '',
      slot: slot === '',
      type: requestType === '',
    };

    setErrors(nextErrors);

    if (
      !nextErrors.name &&
      !nextErrors.phone &&
      !nextErrors.date &&
      !nextErrors.slot &&
      !nextErrors.type
    ) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setDate('');
    setSlot('');
    setRequestType('');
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
              calendar_month
            </span>
            <span className="font-label text-label-md">Consultation non urgente</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Demande de Rendez-vous
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Transmettez vos disponibilités souhaitées pour une consultation programmée. Ce formulaire ne constitue pas un
            service d&apos;urgence.
          </p>
        </div>
      </section>

      {/* Appointment Request Form Section */}
      <section className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Form Container */}
          <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div
              role="alert"
              className="flex items-start gap-gutter-md rounded-md bg-primary-container border border-outline-variant p-gutter-md text-on-primary-container"
            >
              <span className="material-symbols-outlined text-primary shrink-0 mt-0.5" aria-hidden="true">
                info
              </span>
              <span className="font-body text-body-sm">
                L&apos;envoi de ce formulaire constitue une demande préalable : votre rendez-vous n&apos;est confirmé
                qu&apos;après un appel de notre équipe.
              </span>
            </div>

            {submitted ? (
              <div
                id="rdv-confirmation"
                role="status"
                className="flex flex-col gap-gutter-md rounded-md bg-success-container border border-outline-variant p-gutter-xl text-on-success-container"
              >
                <div className="flex items-start gap-gutter-md">
                  <span className="material-symbols-outlined text-success text-headline-sm shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-headline-sm">Demande enregistrée</h2>
                    <p className="font-body text-body-md">
                      Votre demande a bien été transmise au Cabinet Dr Ouzeri.{' '}
                      <strong>
                        Attention : ce message ne constitue pas un rendez-vous confirmé tant que le cabinet ne vous a
                        pas recontacté par téléphone.
                      </strong>
                    </p>
                  </div>
                </div>

                <div
                  id="rdv-summary"
                  className="bg-surface rounded border border-outline-variant p-gutter-md text-on-surface grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-sm"
                >
                  <div>
                    <strong>Patient :</strong> {name}
                  </div>
                  <div className="tabular-nums">
                    <strong>Téléphone :</strong> {phone}
                  </div>
                  <div className="tabular-nums">
                    <strong>Date souhaitée :</strong> {date}
                  </div>
                  <div>
                    <strong>Créneau :</strong> {slot}
                  </div>
                  <div className="sm:col-span-2">
                    <strong>Type :</strong> {requestType}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="#accueil"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('accueil');
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-150"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      home
                    </span>
                    <span>Retour à l&apos;accueil</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-surface border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-md transition-colors duration-150"
                  >
                    Nouvelle demande
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="rdv-form"
                noValidate
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
              >
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Nom complet *</span>
                  <input
                    id="r-name"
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
                      Veuillez saisir votre nom complet.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Numéro de téléphone *</span>
                  <input
                    id="r-phone"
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
                  <span className="font-label text-label-md text-on-surface">Date souhaitée *</span>
                  <input
                    id="r-date"
                    name="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date) setErrors((prev) => ({ ...prev, date: false }));
                    }}
                    aria-invalid={errors.date ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.date && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez choisir une date souhaitée.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Créneau souhaité *</span>
                  <select
                    id="r-slot"
                    name="slot"
                    required
                    value={slot}
                    onChange={(e) => {
                      setSlot(e.target.value);
                      if (errors.slot) setErrors((prev) => ({ ...prev, slot: false }));
                    }}
                    aria-invalid={errors.slot ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="">Choisir un créneau</option>
                    <option value="Matin">Matin</option>
                    <option value="Début d'après-midi">Début d&apos;après-midi</option>
                    <option value="Fin d'après-midi">Fin d&apos;après-midi</option>
                  </select>
                  {errors.slot && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez sélectionner un créneau souhaité.
                    </span>
                  )}
                </label>

                <label className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">Type de demande *</span>
                  <select
                    id="r-type"
                    name="type"
                    required
                    value={requestType}
                    onChange={(e) => {
                      setRequestType(e.target.value);
                      if (errors.type) setErrors((prev) => ({ ...prev, type: false }));
                    }}
                    aria-invalid={errors.type ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="">Sélectionner le type de demande</option>
                    <option value="Consultation de médecine générale">Consultation de médecine générale</option>
                    <option value="Renseignement administratif">Renseignement administratif</option>
                  </select>
                  {errors.type && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      Veuillez préciser le type de demande.
                    </span>
                  )}
                </label>

                <div className="md:col-span-2 pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150"
                  >
                    <span className="font-label text-label-lg">Envoyer ma demande</span>
                  </button>
                  <a
                    href="#accueil"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('accueil');
                    }}
                    className="font-label text-label-md text-on-surface-variant hover:text-primary"
                  >
                    ← Retour à l&apos;accueil
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Side Summary */}
          <aside className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-primary">Comment ça fonctionne ?</h2>
            <ol className="flex flex-col gap-gutter-md font-body text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  1
                </span>
                <span>Vous indiquez vos coordonnées et le créneau qui vous convient.</span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  2
                </span>
                <span>L&apos;équipe du cabinet vérifie les disponibilités du Dr Ouzeri.</span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  3
                </span>
                <span>Nous vous rappelons au numéro indiqué pour confirmer votre passage.</span>
              </li>
            </ol>
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-outline">Besoin d&apos;une réponse directe ?</span>
              <a
                href="tel:0669948309"
                onClick={onCallTrigger}
                className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-primary hover:text-secondary tabular-nums"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>0669 94 83 09</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <EmergencyBanner onCallTrigger={onCallTrigger} />
    </>
  );
}
