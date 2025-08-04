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
import { Star } from 'lucide-react';

function AddReviewForm({ open, onOpenChange, onReviewSubmit }) {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({
    defaultValues: {
      rating: 5,
    },
  });
  const { toast } = useToast();
  const rating = watch('rating');

  React.useEffect(() => {
    register('rating', { required: true, min: 1, max: 5 });
  }, [register]);

  const onSubmit = (data) => {
    onReviewSubmit(data);
    toast({
      title: "Recenzie adăugată! 🎉",
      description: "Mulțumim pentru feedback-ul dumneavoastră.",
      className: "bg-green-500 text-white",
    });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border text-card-foreground">
        <DialogHeader>
          <DialogTitle>Adaugă o recenzie</DialogTitle>
          <DialogDescription>
            Spune-ne cum a fost experiența ta cu Netcom Activ.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nume</Label>
            <Input id="name" {...register("name", { required: "Numele este obligatoriu." })} />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">Rol/Companie</Label>
            <Input id="role" {...register("role", { required: "Rolul este obligatoriu." })} />
            {errors.role && <span className="text-red-500 text-sm">{errors.role.message}</span>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="review">Recenzie</Label>
            <Textarea id="review" {...register("review", { required: "Recenzia este obligatorie." })} />
            {errors.review && <span className="text-red-500 text-sm">{errors.review.message}</span>}
          </div>
          <div className="grid gap-2">
            <Label>Rating</Label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-6 h-6 cursor-pointer transition-colors ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`}
                  onClick={() => setValue('rating', star, { shouldValidate: true })}
                />
              ))}
            </div>
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="secondary">Anulează</Button>
            </DialogClose>
            <Button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">Trimite Recenzie</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddReviewForm;