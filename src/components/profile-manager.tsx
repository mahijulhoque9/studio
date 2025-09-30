"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Loader2, Sparkles } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { generateProfileImage, type GenerateProfileImageOutput } from '@/ai/flows/generate-profile-image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const formSchema = z.object({
  prompt: z.string().min(10, {
    message: 'Please enter a prompt of at least 10 characters.',
  }),
});

export function ProfileManager() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageData, setImageData] = useState<GenerateProfileImageOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const defaultAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar-placeholder');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    try {
      const result = await generateProfileImage({ prompt: values.prompt });
      setImageData(result);
      toast({
        title: 'Image Generated!',
        description: 'Your new profile picture is ready.',
      });
      setOpen(false);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate the image. Please try again.',
      });
    } finally {
      setLoading(false);
      form.reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Avatar className="cursor-pointer border-2 border-primary/50 hover:border-primary transition-colors">
          <AvatarImage src={imageData?.imageDataUri ?? defaultAvatar?.imageUrl} alt="User profile image" data-ai-hint="person face" />
          <AvatarFallback>
            <User className="h-6 w-6" />
          </AvatarFallback>
        </Avatar>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <DialogHeader>
              <DialogTitle>Generate Profile Image</DialogTitle>
              <DialogDescription>
                Describe the profile image you want to generate using AI.
              </DialogDescription>
            </DialogHeader>
            <div className="p-0">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image Prompt</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., A minimalist logo with a mountain, blue and white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
