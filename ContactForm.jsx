import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useTranslation } from 'react-i18next';

function ContactForm({ open, onOpenChange }) {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data) => {
    console.log("Contact form submitted:", data);
    toast({
      title: t('contactFormSuccessTitle'),
      description: t('contactFormSuccessDesc'),
      className: "bg-green-500 text-white",
    });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border text-foreground">
        <DialogHeader>
          <DialogTitle>{t('contactFormTitle')}</DialogTitle>
          <DialogDescription>
            {t('contactFormDesc')}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              {t('contactFormName')}
            </Label>
            <Input id="name" {...register("name", { required: true })} className="col-span-3 bg-background" />
            {errors.name && <span className="col-span-4 text-red-500 text-sm text-right">{t('contactFormNameError')}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              {t('contactFormEmail')}
            </Label>
            <Input id="email" type="email" {...register("email", { required: true })} className="col-span-3 bg-background" />
            {errors.email && <span className="col-span-4 text-red-500 text-sm text-right">{t('contactFormEmailError')}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="message" className="text-right">
              {t('contactFormMessage')}
            </Label>
            <Textarea id="message" {...register("message", { required: true })} className="col-span-3 bg-background" />
            {errors.message && <span className="col-span-4 text-red-500 text-sm text-right">{t('contactFormMessageError')}</span>}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">{t('contactFormCancel')}</Button>
            </DialogClose>
            <Button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">{t('contactFormSubmit')}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ContactForm;