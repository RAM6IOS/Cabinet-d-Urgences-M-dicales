import { useState, type FormEvent } from 'react';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NavigateFn } from '../types';

interface DemandeRendezVousPageProps {
  language: Language;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

type SlotKey = '' | 'morning' | 'earlyAfternoon' | 'lateAfternoon';
type RequestTypeKey = '' | 'general' | 'admin';

interface RdvFormErrors {
  name?: boolean;
  phone?: boolean;
  date?: boolean;
  slot?: boolean;
  type?: boolean;
}

export function DemandeRendezVousPage({
  language,
  onNavigate,
  onCallTrigger,
}: DemandeRendezVousPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState<SlotKey>('');
  const [requestType, setRequestType] = useState<RequestTypeKey>('');
  const [errors, setErrors] = useState<RdvFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const t = TRANSLATIONS[language].demandeRdv;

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

  const localizedSlot = slot ? t.slotOptions[slot] : '';
  const localizedType = requestType ? t.typeOptions[requestType] : '';

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-surface border border-outline-variant text-primary">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              calendar_month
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
              <span className="font-body text-body-sm">{t.infoAlert}</span>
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
                    <h2 className="font-headline text-headline-sm">{t.successTitle}</h2>
                    <p className="font-body text-body-md">
                      {t.successLead} <strong>{t.successWarning}</strong>
                    </p>
                  </div>
                </div>

                <div
                  id="rdv-summary"
                  className="bg-surface rounded border border-outline-variant p-gutter-md text-on-surface grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-body text-body-sm"
                >
                  <div>
                    <strong>{t.summaryPatient}</strong> {name}
                  </div>
                  <div className="tabular-nums">
                    <strong>{t.summaryPhone}</strong>{' '}
                    <span dir="ltr">{phone}</span>
                  </div>
                  <div className="tabular-nums">
                    <strong>{t.summaryDate}</strong>{' '}
                    <span dir="ltr">{date}</span>
                  </div>
                  <div>
                    <strong>{t.summarySlot}</strong> {localizedSlot}
                  </div>
                  <div className="sm:col-span-2">
                    <strong>{t.summaryType}</strong> {localizedType}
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
                    <span>{t.homeBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-surface border border-outline-variant text-primary hover:bg-surface-container-low font-label text-label-md transition-colors duration-150"
                  >
                    {t.newRequestBtn}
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
                  <span className="font-label text-label-md text-on-surface">{t.nameLabel}</span>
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
                  <span className="font-label text-label-md text-on-surface">{t.phoneLabel}</span>
                  <input
                    id="r-phone"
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
                  <span className="font-label text-label-md text-on-surface">{t.dateLabel}</span>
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
                      {t.dateError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.slotLabel}</span>
                  <select
                    id="r-slot"
                    name="slot"
                    required
                    value={slot}
                    onChange={(e) => {
                      setSlot(e.target.value as SlotKey);
                      if (errors.slot) setErrors((prev) => ({ ...prev, slot: false }));
                    }}
                    aria-invalid={errors.slot ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="">{t.slotPlaceholder}</option>
                    <option value="morning">{t.slotOptions.morning}</option>
                    <option value="earlyAfternoon">{t.slotOptions.earlyAfternoon}</option>
                    <option value="lateAfternoon">{t.slotOptions.lateAfternoon}</option>
                  </select>
                  {errors.slot && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.slotError}
                    </span>
                  )}
                </label>

                <label className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">{t.typeLabel}</span>
                  <select
                    id="r-type"
                    name="type"
                    required
                    value={requestType}
                    onChange={(e) => {
                      setRequestType(e.target.value as RequestTypeKey);
                      if (errors.type) setErrors((prev) => ({ ...prev, type: false }));
                    }}
                    aria-invalid={errors.type ? 'true' : undefined}
                    className="w-full rounded border border-outline-variant bg-surface px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:border-secondary focus:ring-2 focus:ring-primary-container focus:outline-none"
                  >
                    <option value="">{t.typePlaceholder}</option>
                    <option value="general">{t.typeOptions.general}</option>
                    <option value="admin">{t.typeOptions.admin}</option>
                  </select>
                  {errors.type && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.typeError}
                    </span>
                  )}
                </label>

                <div className="md:col-span-2 pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150"
                  >
                    <span className="font-label text-label-lg">{t.submitBtn}</span>
                  </button>
                  <a
                    href="#accueil"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('accueil');
                    }}
                    className="font-label text-label-md text-on-surface-variant hover:text-primary"
                  >
                    {t.backHomeLink}
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Side Summary */}
          <aside className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-primary">{t.howTitle}</h2>
            <ol className="flex flex-col gap-gutter-md font-body text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  1
                </span>
                <span>{t.step1}</span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  2
                </span>
                <span>{t.step2}</span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">
                  3
                </span>
                <span>{t.step3}</span>
              </li>
            </ol>
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-outline">{t.directAnswerLabel}</span>
              <a
                href="tel:0669948309"
                onClick={onCallTrigger}
                className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-primary hover:text-secondary tabular-nums self-start"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span dir="ltr">0669 94 83 09</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <EmergencyBanner language={language} onCallTrigger={onCallTrigger} />
    </>
  );
}
