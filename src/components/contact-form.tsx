"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitContactForm, type ContactFormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, MailCheck } from 'lucide-react';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message is too short"),
  newsletter: z.boolean().optional(),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full text-lg py-6">
      {pending ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : 'Send Message'}
    </Button>
  );
}

const EnvelopeIcon = () => (
    <motion.div
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="bg-primary p-6 rounded-full"
    >
      <MailCheck className="h-16 w-16 text-primary-foreground" />
    </motion.div>
  );

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const initialState: ContactFormState = { message: '', status: 'idle' };
  const [state, formAction] = useFormState(submitContactForm, initialState);

  const { register, formState: { errors }, reset } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", message: "", newsletter: false },
  });

  useEffect(() => {
    if (state.status === 'success') {
      reset();
    }
  }, [state.status, reset]);

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            Have a question or want to work with us? Drop us a message below.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto bg-card p-8 rounded-2xl shadow-2xl">
        <AnimatePresence mode="wait">
          {state.status === 'success' ? (
             <motion.div
             key="success"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             className="text-center flex flex-col items-center justify-center h-96"
            >
              <EnvelopeIcon />
              <h3 className="text-2xl font-bold mt-6">{state.message}</h3>
              <p className="text-muted-foreground mt-2">We'll get back to you shortly.</p>
            </motion.div>
          ) : (
            <motion.form 
                key="form"
                ref={formRef} 
                action={formAction}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" {...register('name')} placeholder="John Doe" />
                  {errors.name?.message && <p className="text-destructive mt-1">{errors.name.message}</p>}
                  {state.errors?.name && <p className="text-destructive mt-1">{state.errors.name[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...register('email')} placeholder="you@example.com" />
                  {errors.email?.message && <p className="text-destructive mt-1">{errors.email.message}</p>}
                  {state.errors?.email && <p className="text-destructive mt-1">{state.errors.email[0]}</p>}
                </div>
                <div>
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" {...register('message')} placeholder="How can we help you?" rows={5} />
                  {errors.message?.message && <p className="text-destructive mt-1">{errors.message.message}</p>}
                  {state.errors?.message && <p className="text-destructive mt-1">{state.errors.message[0]}</p>}
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="newsletter" {...register('newsletter')} />
                  <Label htmlFor="newsletter">Sign up for our newsletter</Label>
                </div>
              </div>
              <div className="mt-8">
                <SubmitButton />
              </div>
              {state.status === 'error' && !state.errors && (
                <p className="text-destructive mt-4 text-center">{state.message}</p>
              )}
            </motion.form>
          )}
           </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
