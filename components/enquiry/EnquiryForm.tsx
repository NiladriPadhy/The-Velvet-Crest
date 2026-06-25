'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { enquirySchema, type EnquiryInput } from '@/lib/validation';
import { submitEnquiry } from '@/lib/enquiry';
import type { EnquirySubmission } from '@/lib/types';
import { roomNames } from '@/data/rooms';
import { branchNames } from '@/data/branches';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { SubmitFeedback, type SubmitState } from '@/components/enquiry/SubmitFeedback';

interface EnquiryFormProps {
  defaultRoomType?: string;
  defaultBranch?: string;
  sourcePage?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export function EnquiryForm({
  defaultRoomType = '',
  defaultBranch = '',
  sourcePage,
  onSuccess,
  compact = false,
}: EnquiryFormProps) {
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const renderedAt = useMemo(() => Date.now(), []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      roomType: defaultRoomType,
      preferredBranch: defaultBranch,
      checkIn: '',
      checkOut: '',
      guests: '',
      message: '',
      company: '',
    },
  });

  // Keep selects in sync if the deep-link defaults change (e.g. modal reopened).
  useEffect(() => {
    if (defaultRoomType) setValue('roomType', defaultRoomType);
  }, [defaultRoomType, setValue]);
  useEffect(() => {
    if (defaultBranch) setValue('preferredBranch', defaultBranch);
  }, [defaultBranch, setValue]);

  const onSubmit = async (values: EnquiryInput) => {
    setState('submitting');
    setErrorMsg('');

    const payload: EnquirySubmission = {
      name: values.name || undefined,
      phone: values.phone,
      email: values.email || undefined,
      roomType: values.roomType || undefined,
      preferredBranch: values.preferredBranch || undefined,
      checkIn: values.checkIn || undefined,
      checkOut: values.checkOut || undefined,
      guests:
        values.guests === '' || values.guests === undefined ? undefined : Number(values.guests),
      message: values.message || undefined,
      sourcePage: sourcePage ?? (typeof window !== 'undefined' ? window.location.pathname : ''),
      company: values.company || '',
      _renderedAt: renderedAt,
    };

    const result = await submitEnquiry(payload);
    if (result.ok) {
      setState('success');
      reset();
      onSuccess?.();
    } else {
      setState('error');
      setErrorMsg(result.error);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {/* Honeypot — visually hidden, must stay empty. */}
      <div className="sr-only-field" aria-hidden="true">
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('company')}
        />
      </div>

      <div className={compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <Field label="Name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" type="text" autoComplete="name" placeholder="Your name" {...register('name')} />
        </Field>

        <Field label="Phone" htmlFor="phone" required error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. +91 98765 43210"
            aria-invalid={!!errors.phone}
            aria-required="true"
            {...register('phone')}
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Room type" htmlFor="roomType" error={errors.roomType?.message}>
          <Select id="roomType" {...register('roomType')}>
            <option value="">Any room type</option>
            {roomNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Preferred branch" htmlFor="preferredBranch" error={errors.preferredBranch?.message}>
          <Select id="preferredBranch" {...register('preferredBranch')}>
            <option value="">Any branch</option>
            {branchNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="Check-in" htmlFor="checkIn" error={errors.checkIn?.message}>
          <Input id="checkIn" type="date" min={today} {...register('checkIn')} />
        </Field>
        <Field label="Check-out" htmlFor="checkOut" error={errors.checkOut?.message}>
          <Input
            id="checkOut"
            type="date"
            min={today}
            aria-invalid={!!errors.checkOut}
            {...register('checkOut')}
          />
        </Field>
        <Field label="Guests" htmlFor="guests" error={errors.guests?.message}>
          <Input id="guests" type="number" min={1} max={20} placeholder="2" {...register('guests')} />
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={errors.message?.message}>
        <Textarea
          id="message"
          placeholder="Tell us about your stay, special requests or questions…"
          {...register('message')}
        />
      </Field>

      <SubmitFeedback state={state} error={errorMsg} />

      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-crest-stone">
          <span className="text-crest-wine">*</span> Phone is required. We&apos;ll never share your
          details.
        </p>
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? 'Sending…' : 'Send enquiry'}
        </Button>
      </div>
    </form>
  );
}
