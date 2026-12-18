import React, { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES_LIST } from '../../data/services';
import { Button } from '../common/Button';
import './QuoteForm.css';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  jobType: string;
  description: string;
  preferWhatsapp: boolean;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  postcode: '',
  jobType: '',
  description: '',
  preferWhatsapp: false,
  consent: false,
};

export const QuoteForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!values.phone.trim()) nextErrors.phone = 'Please enter a contact telephone number.';
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.postcode.trim()) nextErrors.postcode = 'Please enter the property postcode.';
    if (!values.jobType) nextErrors.jobType = 'Please select the type of work required.';
    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description = 'Please provide a brief description of the work (at least 15 characters).';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm you are happy for us to contact you regarding this enquiry.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;

    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? Boolean(checked) : value,
    }));

    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files).slice(0, 5) : [];
    setFiles(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setFiles([]);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="quote-form-success card" role="status" aria-live="polite">
        <CheckCircle2 size={34} strokeWidth={1.6} className="quote-form-success__icon" aria-hidden="true" />
        <h3 className="quote-form-success__title">Enquiry prepared for {values.fullName}</h3>
        <p className="quote-form-success__body">
          Thank you for getting in touch regarding <strong>{values.jobType}</strong> at{' '}
          <strong>{values.postcode.toUpperCase()}</strong>. In the live website, this form will
          deliver your details{files.length > 0 ? ` and ${files.length} attached photograph(s)` : ''}{' '}
          directly to Adrian.
        </p>
        <p className="quote-form-success__note">
          For immediate enquiries during this preview, please call{' '}
          <a href="tel:02074856278">020 7485 6278</a> or{' '}
          <a href="tel:07916324991">07916 324991</a>.
        </p>
        <Button variant="secondary" onClick={handleReset}>
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form className="quote-form card" onSubmit={handleSubmit} noValidate>
      <div className="quote-form__grid">
        <div className="quote-form__field">
          <label htmlFor="fullName" className="quote-form__label">
            Full name <span className="quote-form__req">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            className={`quote-form__input ${errors.fullName ? 'has-error' : ''}`}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
            placeholder="e.g. Sarah Jenkins"
          />
          {errors.fullName && (
            <span id="err-fullName" className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="phone" className="quote-form__label">
            Phone number <span className="quote-form__req">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            className={`quote-form__input ${errors.phone ? 'has-error' : ''}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            placeholder="e.g. 07700 900123"
          />
          {errors.phone && (
            <span id="err-phone" className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.phone}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="email" className="quote-form__label">
            Email address <span className="quote-form__req">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            className={`quote-form__input ${errors.email ? 'has-error' : ''}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            placeholder="you@example.co.uk"
          />
          {errors.email && (
            <span id="err-email" className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.email}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="postcode" className="quote-form__label">
            Postcode <span className="quote-form__req">*</span>
          </label>
          <input
            id="postcode"
            name="postcode"
            type="text"
            autoComplete="postal-code"
            value={values.postcode}
            onChange={handleChange}
            className={`quote-form__input ${errors.postcode ? 'has-error' : ''}`}
            aria-invalid={Boolean(errors.postcode)}
            aria-describedby={errors.postcode ? 'err-postcode' : undefined}
            placeholder="e.g. NW5 2AA"
          />
          {errors.postcode && (
            <span id="err-postcode" className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.postcode}
            </span>
          )}
        </div>
      </div>

      <div className="quote-form__field">
        <label htmlFor="jobType" className="quote-form__label">
          Type of work <span className="quote-form__req">*</span>
        </label>
        <select
          id="jobType"
          name="jobType"
          value={values.jobType}
          onChange={handleChange}
          className={`quote-form__input quote-form__select ${errors.jobType ? 'has-error' : ''}`}
          aria-invalid={Boolean(errors.jobType)}
          aria-describedby={errors.jobType ? 'err-jobType' : undefined}
        >
          <option value="">Select a service category...</option>
          {SERVICES_LIST.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="General Building & Maintenance">General Building &amp; Maintenance</option>
        </select>
        {errors.jobType && (
          <span id="err-jobType" className="quote-form__error" role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.jobType}
          </span>
        )}
      </div>

      <div className="quote-form__field">
        <label htmlFor="description" className="quote-form__label">
          Project description <span className="quote-form__req">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          className={`quote-form__input quote-form__textarea ${errors.description ? 'has-error' : ''}`}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'err-description' : undefined}
          placeholder="Tell us about the property, the work needed and your preferred timeframe."
        />
        {errors.description && (
          <span id="err-description" className="quote-form__error" role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.description}
          </span>
        )}
      </div>

      <div className="quote-form__field">
        <label htmlFor="projectPhotos" className="quote-form__label">
          Project photographs <span className="quote-form__opt">(Optional)</span>
        </label>
        <label htmlFor="projectPhotos" className="quote-form__upload">
          <Upload size={18} strokeWidth={1.75} aria-hidden="true" />
          <div className="quote-form__upload-text">
            <span>
              {files.length > 0
                ? `${files.length} file(s) selected: ${files.map((f) => f.name).join(', ')}`
                : 'Attach photographs of the area or exterior (up to 5 images)'}
            </span>
            <small>Project photographs can help explain the job before a site visit.</small>
          </div>
          <input
            id="projectPhotos"
            name="projectPhotos"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      <div className="quote-form__field">
        <label className="quote-form__checkbox-row">
          <input
            type="checkbox"
            name="preferWhatsapp"
            checked={values.preferWhatsapp}
            onChange={handleChange}
            className="quote-form__checkbox"
          />
          <span>
            I would also be happy to receive a reply via WhatsApp (number to be confirmed with Adrian).
          </span>
        </label>
      </div>

      <div className="quote-form__field">
        <label className="quote-form__checkbox-row">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={handleChange}
            className="quote-form__checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'err-consent' : undefined}
          />
          <span>
            I consent to Adrian Noonan Ltd using these details to respond to my building enquiry.
          </span>
        </label>
        {errors.consent && (
          <span id="err-consent" className="quote-form__error" role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.consent}
          </span>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Submit Enquiry
      </Button>
    </form>
  );
};
