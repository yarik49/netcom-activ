
import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function NewsletterForm() {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data) => {
    const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
    if (subscribers.includes(data.email)) {
      toast({
        title: t('newsletterAlreadySubscribed'),
        description: t('newsletterAlreadySubscribedDesc'),
        variant: 'destructive',
      });
    } else {
      subscribers.push(data.email);
      localStorage.setItem('subscribers', JSON.stringify(subscribers));
      toast({
        title: t('newsletterSuccessTitle'),
        description: t('newsletterSuccessDesc'),
        className: "bg-green-500 text-white",
      });
    }
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <div className="relative">
        <Input
          type="email"
          placeholder="Email"
          {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
          className="bg-white/90 text-gray-800 placeholder-gray-500 border-transparent focus:ring-2 focus:ring-white/80 h-14 pl-5 pr-16 rounded-full"
        />
        <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 text-white rounded-full h-10 w-10">
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
      {errors.email && <p className="text-yellow-300 text-sm text-left pl-4">{t('newsletterInvalidEmail')}</p>}
    </form>
  );
}

export default NewsletterForm;
