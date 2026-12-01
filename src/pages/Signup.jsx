import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckIcon } from '../components/Icons.jsx';
import { StoreButtons } from '../components/StoreButtons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { submitSignup } from '../lib/api.js';
import { DRIVER_DOCS } from '../lib/site.js';

const ROLES = [
  { id: 'rider', label: 'Rider', hint: 'Book rides and deliveries' },
  { id: 'driver', label: 'Driver', hint: 'Drive with your car' },
  { id: 'dispatch', label: 'Dispatch rider', hint: 'Deliver with a bike' },
];
const STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

const EMPTY = { firstName: '', lastName: '', phone: '', email: '', gender: '', state: 'FCT Abuja', address: '', referral: '', vehicle: '', plate: '', agree: false };

function validate(v, role) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = 'Enter your first name.';
  if (!v.lastName.trim()) e.lastName = 'Enter your last name.';
  const digits = v.phone.replace(/\D/g, '');
  if (!/^(0\d{10}|234\d{10})$/.test(digits)) e.phone = 'Enter a Nigerian number, e.g. 0803 123 4567.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'That email address looks incomplete.';
  if (role !== 'rider') {
    if (v.address.trim().length < 5) e.address = 'Enter your home address.';
    if (!v.vehicle.trim()) e.vehicle = role === 'driver' ? 'Tell us the make and model of your car.' : 'Tell us what you ride.';
    if (!v.plate.trim()) e.plate = 'Enter your plate number.';
  }
  if (!v.agree) e.agree = 'Please accept the terms to continue.';
  return e;
}

function Field({ label, name, error, children, optional }) {
  return (
    <label className={`field${error ? ' has-error' : ''}`} htmlFor={name}>
      <span>{label}{optional && <em> (optional)</em>}</span>
      {children}
      {error && <small className="field-error" id={`${name}-err`}>{error}</small>}
    </label>
  );
}

export default function Signup() {
  usePageTitle('Sign up', 'Join Sabi Ride as a rider, driver or dispatch rider. It takes about 2 minutes.');
  const [params, setParams] = useSearchParams();
  const initialRole = ROLES.some((r) => r.id === params.get('role')) ? params.get('role') : 'rider';
  const [role, setRole] = useState(initialRole);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const pickRole = (id) => {
    setRole(id);
    setErrors({});
    setParams(id === 'rider' ? {} : { role: id }, { replace: true });
  };
  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, role);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setStatus('sending');
    await submitSignup({ ...values, role });
    setStatus('done');
  };

  const isPartner = role !== 'rider';
  const aria = (k) => ({ id: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined });

  return (
    <section className="signup">
      <div className="wrap signup-grid">
        <div className="signup-copy">
          <span className="page-kicker">Join Sabi Ride</span>
          <h1 className="h-display">{isPartner ? <>Start earning<br />on your terms.</> : <>Ride at the<br />price you set.</>}</h1>
          <p className="lede">
            {isPartner
              ? 'Tell us about yourself and your vehicle. We will guide you through verification before your first trip.'
              : 'Create your account, then download the app to offer your first fare.'}
            {' '}It takes about 2 minutes.
          </p>
          {isPartner ? (
            <div className="signup-docs">
              <b>Have these ready</b>
              <ul>{DRIVER_DOCS.map((d) => <li key={d}><CheckIcon />{d}</li>)}</ul>
            </div>
          ) : (
            <StoreButtons />
          )}
        </div>

        <div className="form-card">
          {status === 'done' ? (
            <div className="form-done" role="status">
              <span className="done-badge"><CheckIcon /></span>
              <h2>Thanks, {values.firstName.trim()}.</h2>
              <p>
                {isPartner
                  ? 'We have your details. Our team will contact you on ' + values.phone + ' about the next step: verifying your documents.'
                  : 'Your details are in. Download the Sabi Ride app and sign in with ' + values.phone + ' to book your first ride.'}
              </p>
              {isPartner ? <Link to="/drive" className="btn btn-blue">Back to driver info</Link> : <StoreButtons className="hero-actions static dark" />}
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <fieldset className="role-pick">
                <legend>I want to join as a</legend>
                {ROLES.map((r) => (
                  <button type="button" key={r.id} className={role === r.id ? 'on' : undefined} aria-pressed={role === r.id} onClick={() => pickRole(r.id)}>
                    <b>{r.label}</b><small>{r.hint}</small>
                  </button>
                ))}
              </fieldset>

              <div className="field-row">
                <Field label="First name" name="firstName" error={errors.firstName}>
                  <input {...aria('firstName')} autoComplete="given-name" value={values.firstName} onChange={set('firstName')} />
                </Field>
                <Field label="Last name" name="lastName" error={errors.lastName}>
                  <input {...aria('lastName')} autoComplete="family-name" value={values.lastName} onChange={set('lastName')} />
                </Field>
              </div>
              <div className="field-row">
                <Field label="Phone number" name="phone" error={errors.phone}>
                  <input {...aria('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 123 4567" value={values.phone} onChange={set('phone')} />
                </Field>
                <Field label="Email" name="email" error={errors.email} optional>
                  <input {...aria('email')} type="email" autoComplete="email" value={values.email} onChange={set('email')} />
                </Field>
              </div>
              <div className="field-row">
                <Field label="State" name="state">
                  <select id="state" value={values.state} onChange={set('state')}>
                    {STATES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Gender" name="gender" optional>
                  <select id="gender" value={values.gender} onChange={set('gender')}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </Field>
              </div>
              {isPartner && (
                <Field label="Address" name="address" error={errors.address}>
                  <input {...aria('address')} autoComplete="street-address" value={values.address} onChange={set('address')} />
                </Field>
              )}

              {isPartner && (
                <div className="field-row">
                  <Field label={role === 'driver' ? 'Car make and model' : 'Bike make and model'} name="vehicle" error={errors.vehicle}>
                    <input {...aria('vehicle')} placeholder={role === 'driver' ? 'Toyota Corolla 2015' : 'Bajaj Boxer'} value={values.vehicle} onChange={set('vehicle')} />
                  </Field>
                  <Field label="Plate number" name="plate" error={errors.plate}>
                    <input {...aria('plate')} placeholder="ABJ 412 KL" value={values.plate} onChange={set('plate')} />
                  </Field>
                </div>
              )}

              <Field label="Referral code" name="referral" optional>
                <input id="referral" value={values.referral} onChange={set('referral')} />
              </Field>

              <label className={`check${errors.agree ? ' has-error' : ''}`} htmlFor="agree">
                <input type="checkbox" {...aria('agree')} checked={values.agree} onChange={set('agree')} />
                <span>I agree to the <Link to="/terms">terms</Link> and <Link to="/privacy">privacy policy</Link>.</span>
              </label>
              {errors.agree && <small className="field-error" id="agree-err">{errors.agree}</small>}

              <button type="submit" className="btn btn-blue form-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : isPartner ? 'Submit application' : 'Create account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
