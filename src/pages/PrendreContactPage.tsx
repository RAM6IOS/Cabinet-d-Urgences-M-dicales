import { useState, type FormEvent } from 'react';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NavigateFn } from '../types';

interface PrendreContactPageProps {
  language: Language;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

interface ContactFormErrors {
  name?: boolean;
  phone?: boolean;
  reason?: boolean;
  message?: boolean;
}

export function PrendreContactPage({
  language,
  onNavigate,
  onCallTrigger,
}: PrendreContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const t = TRANSLATIONS[language].prendreContact;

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
            <span className="font-label text-label-md">{t.badge}</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            {t.h1}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {t.subtitle}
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
                  <span className="font-label text-label-sm text-outline uppercase tracking-wider">
                    {t.phoneLabel}
                  </span>
                  <a
                    href="tel:0669948309"
                    onClick={onCallTrigger}
                    dir="ltr"
                    className="font-mono text-title-lg text-primary hover:text-secondary tabular-nums self-start"
                  >
                    0669 94 83 09
                  </a>
                  <span className="font-body text-body-sm text-on-surface-variant">{t.phoneDesc}</span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md pt-gutter-md border-t border-outline-variant">
                <div className="w-10 h-10 rounded bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-outline uppercase tracking-wider">
                    {t.addressLabel}
                  </span>
                  <p className="font-headline text-title-md text-primary">
                    {t.addressLine1}
                    <br />
                    {t.addressLine2}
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
                    {t.hoursLabel}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">{t.hoursDesc}</p>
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
                  <span>{t.whatsappBtn}</span>
                </a>
                <p className="font-body text-body-sm text-outline">{t.whatsappNote}</p>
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
                <h2 className="font-headline text-title-md text-primary">{t.mapsTitle}</h2>
                <p className="font-body text-body-sm text-on-primary-container max-w-xs">{t.mapsAddress}</p>
              </div>
              <div className="p-gutter-md bg-surface flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-outline">{t.mapsCity}</span>
                <a
                  href="https://maps.google.com/?q=83+Rue+Si+Ben+Youcef+Boufarik+Blida+Algerie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-secondary-hover"
                >
                  <span>{t.mapsOpen}</span>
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
              <h2 className="font-headline text-headline-md text-primary">{t.formTitle}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{t.formSubtitle}</p>
            </div>

            {/* Sensitive data warning */}
            <div
              role="alert"
              className="flex items-start gap-gutter-md rounded-md bg-primary-container border border-outline-variant p-gutter-md text-on-primary-container"
            >
              <span className="material-symbols-outlined text-primary shrink-0 mt-0.5" aria-hidden="true">
                privacy_tip
              </span>
              <span className="font-body text-body-sm">{t.privacyAlert}</span>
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
                    <h3 className="font-headline text-title-md">{t.successTitle}</h3>
                    <p className="font-body text-body-md">{t.successDesc}</p>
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
                    {t.successHomeBtn}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-gutter-md py-2 rounded bg-surface border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-low transition-colors duration-150"
                  >
                    {t.successResetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-form" noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.nameLabel}</span>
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
                    placeholder={t.namePlaceholder}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.name && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.nameError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.phoneFieldLabel}</span>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    aria-invalid={errors.phone ? 'true' : undefined}
                    placeholder={t.phonePlaceholder}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none rtl:text-right"
                  />
                  {errors.phone && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.phoneError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.reasonLabel}</span>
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
                    <option value="">{t.reasonPlaceholder}</option>
                    <option value="info">{t.reasonOptions.info}</option>
                    <option value="horaires">{t.reasonOptions.horaires}</option>
                    <option value="administratif">{t.reasonOptions.administratif}</option>
                  </select>
                  {errors.reason && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.reasonError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.messageLabel}</span>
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
                    placeholder={t.messagePlaceholder}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  />
                  {errors.message && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.messageError}
                    </span>
                  )}
                </label>

                <div className="pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150"
                  >
                    <span className="font-label text-label-lg">{t.submitBtn}</span>
                  </button>
                  <a
                    href="#demande-rendez-vous"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('demande-rendez-vous');
                    }}
                    className="font-label text-label-md text-secondary hover:text-secondary-hover"
                  >
                    {t.rdvLink}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <EmergencyBanner language={language} onCallTrigger={onCallTrigger} />
    </>
  );
}
