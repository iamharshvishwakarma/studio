'use client';

import { useState } from 'react';
import { suggestProjects, type SuggestProjectsInput } from '@/ai/flows/project-suggestions';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { projectsData } from '@/lib/data';

const FormSchema = z.object({
  projectDescriptions: z.string().min(10, {
    message: "Please enter descriptions for at least a few projects.",
  }),
  desiredJob: z.string().min(2, {
    message: "Desired job must be at least 2 characters.",
  }),
})

export function ProjectSuggestionModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const defaultProjectDescriptions = projectsData.items.map(p => `${p.title}: ${p.synopsis}`).join('\n\n');

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projectDescriptions: defaultProjectDescriptions,
      desiredJob: "AI/ML Engineer",
    },
  })

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setSuggestions([]);

    const input: SuggestProjectsInput = {
      projectDescriptions: data.projectDescriptions.split('\n\n').filter(d => d.trim() !== ''),
      desiredJob: data.desiredJob,
    };
    
    try {
      const result = await suggestProjects(input);
      setSuggestions(result.suggestedProjects);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to get suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Wand2 className="mr-2 h-4 w-4" />
          Get AI Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] bg-card border-border">
        <DialogHeader>
          <DialogTitle>AI Project Suggester</DialogTitle>
          <DialogDescription>
            Let AI help you choose which projects to feature based on your desired job title.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="projectDescriptions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Descriptions</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter each project description, separated by a blank line."
                      className="resize-y min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="desiredJob"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Job Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Software Engineer, Data Scientist" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Suggest Projects'
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
        
        {suggestions.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Suggested Projects (Ranked)</h3>
            <ul className="list-decimal list-inside space-y-2 rounded-md border p-4">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="text-sm text-foreground/90">{suggestion}</li>
              ))}
            </ul>
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
}
