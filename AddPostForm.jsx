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

function AddPostForm({ open, onOpenChange, onPostSubmit }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data) => {
    const password = window.prompt("Introduceți parola de administrator:");
    if (password === "admin123") { // Not secure, for demonstration only!
      const newPost = {
        ...data,
        id: Date.now(),
        date: new Date().toLocaleDateString('ro-RO'),
        image: 'https://images.unsplash.com/photo-1555949963-ff98c6726214?w=800&auto=format&fit=crop',
      };
      onPostSubmit(newPost);
      toast({
        title: "Articol Publicat! 🚀",
        description: "Noul articol de blog este acum vizibil pe site.",
        className: "bg-green-500 text-white",
      });
      reset();
      onOpenChange(false);
    } else {
      toast({
        title: "Parolă Incorectă!",
        description: "Nu aveți permisiunea de a publica articole.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-card border text-card-foreground">
        <DialogHeader>
          <DialogTitle>Adaugă Articol Nou</DialogTitle>
          <DialogDescription>
            Completați detaliile pentru noua postare de pe blog.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Titlu Articol</Label>
            <Input id="title" {...register("title", { required: "Titlul este obligatoriu." })} />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="author">Autor</Label>
            <Input id="author" {...register("author", { required: "Autorul este obligatoriu." })} />
            {errors.author && <p className="text-red-500 text-sm">{errors.author.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="summary">Sumar</Label>
            <Textarea id="summary" {...register("summary", { required: "Sumarul este obligatoriu." })} />
            {errors.summary && <p className="text-red-500 text-sm">{errors.summary.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="content">Conținut Articol</Label>
            <Textarea id="content" rows={10} {...register("content", { required: "Conținutul este obligatoriu." })} />
            {errors.content && <p className="text-red-500 text-sm">{errors.content.message}</p>}
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="secondary">Anulează</Button>
            </DialogClose>
            <Button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">Publică Articol</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddPostForm;