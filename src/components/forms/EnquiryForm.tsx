"use client";

import { useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { services, company } from '@/data/company';

const createSchema = (options: string[]) => z.object({
  name: z.string().trim().min(2, 'Enter your name').max(100),
  company: z.string().trim().max(150),
  phone: z.string().trim().max(30).regex(/^[+0-9 ()-]+$/, 'Enter a valid phone number').refine(v => v.replace(/\D/g, '').length >= 7, 'Enter at least 7 phone digits'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email')]),
  service: z.string().refine(v => options.includes(v), 'Select a service'),
  message: z.string().trim().min(5, 'Describe your request').max(3000, 'Use 3000 characters or fewer'),
});
type Values = z.infer<ReturnType<typeof createSchema>>;

export default function EnquiryForm({ selected = '', title = 'Request support or a quote', productNames }: { selected?: string; title?: string; productNames: string[] }) {
  const options = [...services.map(s => s.name), ...productNames, 'Other / General enquiry'];
  const schema = createSchema(options);
  const id = useId();
  const output = useRef<HTMLTextAreaElement>(null);
  const [result, setResult] = useState('');
  const [status, setStatus] = useState('');
  const [copying, setCopying] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', company: '', phone: '', email: '', service: options.includes(selected) ? selected : '', message: '' },
  });
  const attributes = (key: keyof Values) => ({ id: `${id}-${key}`, 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${id}-${key}-error` : undefined });
  const error = (key: keyof Values) => errors[key] && <span id={`${id}-${key}-error`} className="error" role="alert">{errors[key]?.message}</span>;
  const field = (key: 'name' | 'company' | 'phone' | 'email', label: string, type: string, autoComplete: string) => (
    <label htmlFor={`${id}-${key}`}>{label}<input type={type} autoComplete={autoComplete} required={key === 'name' || key === 'phone'} {...register(key)} {...attributes(key)} />{error(key)}</label>
  );
  async function copy() {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(result);
      setStatus('Copied. Your request has not been sent. Call Designated Tech to arrange how to share it.');
    } catch {
      output.current?.focus();
      output.current?.select();
      setStatus('Automatic copying is unavailable. The request is selected; copy it manually.');
    } finally { setCopying(false); }
  }
  return <div className="support-card">
    <h3>{title}</h3>
    <form noValidate aria-busy={isSubmitting} onChange={() => { setResult(''); setStatus(''); }} onSubmit={handleSubmit(async values => {
      setResult(['Designated Tech enquiry', `Name: ${values.name}`, `Company: ${values.company || 'Not provided'}`, `Phone: ${values.phone}`, `Email: ${values.email || 'Not provided'}`, `Service: ${values.service}`, `Request: ${values.message}`].join('\n'));
      setStatus('Request prepared locally. It has not been sent.');
    })}>
      <div className="fields">{field('name', 'Your name (required)', 'text', 'name')}{field('company', 'Company (optional)', 'text', 'organization')}</div>
      <div className="fields">{field('phone', 'Phone number (required)', 'tel', 'tel')}{field('email', 'Email (optional)', 'email', 'email')}</div>
      <label htmlFor={`${id}-service`}>Service required<select required defaultValue={options.includes(selected) ? selected : ''} {...register('service')} {...attributes('service')}><option value="">Select a service</option>{options.map(s => <option key={s}>{s}</option>)}</select>{error('service')}</label>
      <label htmlFor={`${id}-message`}>Describe your request (required)<textarea required maxLength={3000} {...register('message')} {...attributes('message')} />{error('message')}</label>
      <div className="notice">This form prepares a request for you to copy and share. It does not send information automatically. Details stay in this page and are cleared when you leave.</div>
      <button className="btn" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Preparing…' : 'Prepare request'}</button>
      {result && <div className="status"><p>Copy your request, then call us to arrange the next steps.</p><textarea ref={output} readOnly value={result} aria-label="Prepared request" onFocus={e => e.currentTarget.select()} /><button type="button" className="btn" disabled={copying} onClick={copy}>{copying ? 'Copying…' : 'Copy request'}</button> <a href={`tel:${company.tel}`}>Call us</a></div>}
      <p className="form-feedback" role="status" aria-live="polite">{status}</p>
    </form>
  </div>;
}
