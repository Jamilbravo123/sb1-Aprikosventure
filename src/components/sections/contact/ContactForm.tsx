interface ContactFormProps {
  formRef: React.RefObject<HTMLFormElement>;
  isSubmitting: boolean;
  handleSubmit: (e: React.FormEvent) => void;
}

const inputClasses =
  'block w-full rounded-md border border-white/[0.12] bg-white/[0.035] px-4 py-3 text-[16px] text-paper transition-colors placeholder:text-ash hover:border-white/25 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold';
const labelClasses = 'mb-2 block text-[14px] font-medium text-mist';

export default function ContactForm({ formRef, isSubmitting, handleSubmit }: ContactFormProps) {
  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input type="text" name="name" id="name" autoComplete="name" required className={inputClasses} />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input type="email" name="email" id="email" autoComplete="email" required className={inputClasses} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea name="message" id="message" rows={6} required className={inputClasses} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-50">
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
        <p className="text-[13px] leading-relaxed text-ash max-sm:text-balance max-sm:text-center">
          We use your details only to reply to you. See our{' '}
          <a href="/privacy" className="underline underline-offset-2 transition-colors hover:text-gold-light">
            Privacy Notice
          </a>
          .
        </p>
      </div>
    </form>
  );
}
