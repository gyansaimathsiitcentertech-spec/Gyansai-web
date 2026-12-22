import React, { useRef, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { BATCH_PREFERENCES, CLASS_LEVELS } from '../data/gyansaiData';
import { useSite } from '../context/SiteContext';
import { normalizeIndianMobile, trackEvent } from '../utils/analytics';

export const TARGET_EXAMS = [
  'JEE Main',
  'JEE Advanced',
  'MHT-CET',
  'HSC / CBSE Boards',
  'JEE + MHT-CET + Boards',
  'Foundation (Classes 8–10)',
  'Engineering Maths (M1–M3)',
];

const QUICK_CLASSES = [
  'Class 11 (Science)',
  'Class 12 (Science)',
  'Class 10 (SSC / CBSE)',
  'Class 8–9 (Foundation)',
  'Dropper / Repeater (JEE)',
  'F.E. / S.E. Engineering',
];

const RECENT_SUBMIT_KEY = 'gyansai_recent_enq_v1';
const COOLDOWN_MS = 60_000;

interface EnquiryFormProps {
  source?: string;
  defaultCourse?: string;
  defaultClass?: string;
  defaultExam?: string;
  submitLabel?: string;
  compact?: boolean;
  quick?: boolean;
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#1F386B] focus:ring-2 focus:ring-[#1F386B]/15';

export function EnquiryForm({
  source = 'website',
  defaultCourse = '',
  defaultClass = '',
  defaultExam = '',
  submitLabel = 'Request a Call Back',
  compact = false,
  quick = false,
}: EnquiryFormProps) {
  const { courses, submitEnquiry } = useSite();
  const submittingRef = useRef(false);
  const [form, setForm] = useState({
    student_name: '',
    parent_name: '',
    phone: '',
    email: '',
    class_level: defaultClass,
    target_exam: defaultExam,
    course_name: defaultCourse,
    preferred_batch: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [referenceCode, setReferenceCode] = useState('');

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: '' }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const nextErrors: Record<string, string> = {};
    if (form.student_name.trim().length < 2) {
      nextErrors.student_name = 'Please enter the student’s full name.';
    }
    const normalizedPhone = normalizeIndianMobile(form.phone);
    if (!normalizedPhone) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (quick && !form.class_level) {
      nextErrors.class_level = 'Please select the student’s class.';
    }
    if (quick && !form.target_exam) {
      nextErrors.target_exam = 'Please select a target examination.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const sig = `${normalizedPhone}|${form.class_level}|${form.target_exam || form.course_name}`;
    try {
      const prevRaw = window.sessionStorage.getItem(RECENT_SUBMIT_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw) as { sig: string; ts: number };
        if (prev.sig === sig && Date.now() - prev.ts < COOLDOWN_MS) {
          setStatus('error');
          setServerError(
            'Your enquiry was just submitted. Please wait a minute before submitting again or call +91 9970603939.'
          );
          return;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }

    submittingRef.current = true;
    setStatus('saving');
    setServerError('');

    const courseSummary = form.course_name || form.target_exam;
    const messageCombined =
      quick && form.target_exam
        ? [`Target Exam: ${form.target_exam}`, form.message.trim()].filter(Boolean).join(' | ')
        : form.message.trim();

    try {
      const res = await submitEnquiry({
        student_name: form.student_name,
        parent_name: form.parent_name,
        phone: `+91 ${normalizedPhone}`,
        email: form.email,
        class_level: form.class_level,
        course_name: courseSummary,
        preferred_batch: form.preferred_batch,
        message: messageCombined,
        source,
      });

      if (res.ok) {
        try {
          window.sessionStorage.setItem(
            RECENT_SUBMIT_KEY,
            JSON.stringify({ sig, ts: Date.now() })
          );
        } catch {
          // Ignore storage access restrictions
        }
        setReferenceCode(res.referenceCode || '');
        setStatus('done');
        // Fire analytics conversion event ONLY after backend confirms the save (zero PII)
        trackEvent('generate_lead', {
          form_source: source,
          class_level: form.class_level || 'unspecified',
          target_exam: form.target_exam || form.course_name || 'general',
          lead_type: quick ? 'quick_enquiry' : 'enquiry',
        });
      } else {
        setStatus('error');
        setServerError(res.error || 'Could not submit enquiry. Please try again.');
      }
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-700" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold text-emerald-950">Enquiry received</h3>
        {referenceCode && (
          <p className="mt-2 text-xs font-semibold text-emerald-900">
            Reference Code:{' '}
            <span className="font-mono-num rounded bg-white px-2 py-0.5 font-bold text-[#1F386B]">
              {referenceCode}
            </span>
          </p>
        )}
        <p className="mt-2 text-sm text-emerald-800">
          Thank you. Our academic desk at Gyansai Maths IIT Center will contact you shortly with
          2027–28 batch details and counselling slots.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setReferenceCode('');
            setForm({
              student_name: '',
              parent_name: '',
              phone: '',
              email: '',
              class_level: defaultClass,
              target_exam: defaultExam,
              course_name: defaultCourse,
              preferred_batch: '',
              message: '',
            });
          }}
          className="mt-5 inline-flex items-center justify-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  if (quick) {
    return (
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`enq-student-${source}`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Student Name <span className="text-[#AA2451]">*</span>
            </label>
            <input
              id={`enq-student-${source}`}
              type="text"
              autoComplete="name"
              maxLength={120}
              className={inputCls}
              placeholder="Enter student name"
              value={form.student_name}
              onChange={handleChange('student_name')}
            />
            {errors.student_name && (
              <p className="mt-1 text-xs text-red-600">{errors.student_name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`enq-phone-${source}`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Mobile Number <span className="text-[#AA2451]">*</span>
            </label>
            <input
              id={`enq-phone-${source}`}
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              maxLength={15}
              className={inputCls}
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange('phone')}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`enq-class-${source}`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Class <span className="text-[#AA2451]">*</span>
            </label>
            <select
              id={`enq-class-${source}`}
              className={inputCls}
              value={form.class_level}
              onChange={handleChange('class_level')}
            >
              <option value="">Select class</option>
              {QUICK_CLASSES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            {errors.class_level && (
              <p className="mt-1 text-xs text-red-600">{errors.class_level}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`enq-exam-${source}`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Target Examination <span className="text-[#AA2451]">*</span>
            </label>
            <select
              id={`enq-exam-${source}`}
              className={inputCls}
              value={form.target_exam}
              onChange={handleChange('target_exam')}
            >
              <option value="">Select target exam</option>
              {TARGET_EXAMS.map((exam) => (
                <option key={exam} value={exam}>
                  {exam}
                </option>
              ))}
            </select>
            {errors.target_exam && (
              <p className="mt-1 text-xs text-red-600">{errors.target_exam}</p>
            )}
          </div>
        </div>

        {status === 'error' && serverError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'saving'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#AA2451] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8E1C42] disabled:opacity-60"
        >
          {status === 'saving' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{status === 'saving' ? 'Saving Enquiry...' : submitLabel}</span>
        </button>
        <p className="text-center text-[11px] text-slate-500">
          Your contact details remain strictly private and are used only for academic counselling.
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`enq-student-${source}`}
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Student Name <span className="text-[#AA2451]">*</span>
          </label>
          <input
            id={`enq-student-${source}`}
            type="text"
            autoComplete="name"
            maxLength={120}
            className={inputCls}
            placeholder="Enter full name"
            value={form.student_name}
            onChange={handleChange('student_name')}
          />
          {errors.student_name && <p className="mt-1 text-xs text-red-600">{errors.student_name}</p>}
        </div>

        <div>
          <label
            htmlFor={`enq-phone-${source}`}
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Mobile Number <span className="text-[#AA2451]">*</span>
          </label>
          <input
            id={`enq-phone-${source}`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={15}
            className={inputCls}
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={handleChange('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`enq-class-${source}`}
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Class / Grade
          </label>
          <select
            id={`enq-class-${source}`}
            className={inputCls}
            value={form.class_level}
            onChange={handleChange('class_level')}
          >
            <option value="">Select class</option>
            {CLASS_LEVELS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`enq-course-${source}`}
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Target Programme
          </label>
          <select
            id={`enq-course-${source}`}
            className={inputCls}
            value={form.course_name}
            onChange={handleChange('course_name')}
          >
            <option value="">Select programme</option>
            {courses.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`enq-parent-${source}`}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Parent / Guardian Name
            </label>
            <input
              id={`enq-parent-${source}`}
              type="text"
              maxLength={120}
              className={inputCls}
              placeholder="Optional"
              value={form.parent_name}
              onChange={handleChange('parent_name')}
            />
          </div>
          <div>
            <label
              htmlFor={`enq-batch-${source}`}
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Preferred Batch Timing
            </label>
            <select
              id={`enq-batch-${source}`}
              className={inputCls}
              value={form.preferred_batch}
              onChange={handleChange('preferred_batch')}
            >
              <option value="">Any available batch</option>
              {BATCH_PREFERENCES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor={`enq-msg-${source}`}
          className="mb-1.5 block text-xs font-semibold text-slate-700"
        >
          Message / Query
        </label>
        <textarea
          id={`enq-msg-${source}`}
          rows={compact ? 3 : 4}
          maxLength={1000}
          className={inputCls}
          placeholder="Ask about 2027–28 batches, scholarship test dates, or demo lectures..."
          value={form.message}
          onChange={handleChange('message')}
        />
      </div>

      {status === 'error' && serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'saving'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#AA2451] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8E1C42] disabled:opacity-60"
      >
        {status === 'saving' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{status === 'saving' ? 'Submitting...' : submitLabel}</span>
      </button>
    </form>
  );
}
