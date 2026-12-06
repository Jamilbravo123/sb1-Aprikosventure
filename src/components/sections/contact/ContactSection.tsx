import { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSubmitStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section bg-dark-primary">
      <div className="shell">
        <div className="grid gap-y-14 border-t border-hairline pt-6 lg:grid-cols-12 lg:gap-x-10">
          <div className="max-lg:text-center lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="display-title mt-6 max-lg:text-balance">Building in a Regulated Market?</h2>
            <p className="mt-6 max-w-[40ch] text-[17px] leading-[1.65] text-mist max-lg:mx-auto max-lg:text-balance">
              Founders, investors and partners: tell us what you are working on.
            </p>
            <ContactInfo />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-[52px]">
            <ContactForm formRef={formRef} isSubmitting={isSubmitting} handleSubmit={handleSubmit} />

            {submitStatus === 'success' && (
              <div role="status" className="mt-6 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4">
                <p className="text-[14px] text-emerald-200">
                  Thank you for your message! We'll get back to you soon.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div role="alert" className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 p-4">
                <p className="text-[14px] text-red-200">
                  Sorry, there was an error sending your message. Please try again later.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
