'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import { Input } from '@/components/ui/input';
import React from 'react';
import { useForm } from 'react-hook-form';

import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

// ✅ Schema كامل
const loginSchema = z.object({
   
  email: z
    .string()
    .nonempty("Email is required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid email"
    ),
   
}) 
type RegisterFormFields = z.infer<typeof loginSchema>;

export default function Forgetpassword() {
  const router = useRouter();

  const form = useForm<RegisterFormFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
       
      email: '',
      
      
    },
  });

  async function  handelforgetpassword(values: RegisterFormFields) {
    try {
      const res = await fetch(' https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (data.statusMsg === 'success') {
      
        router.push('/resetcod');
      } else {
        const readableMessage =
          data.message === 'Account Already Exists'
            ? 'This email is already registered. Please log in instead.'
            : data.message;

        toast.error(readableMessage, { position: 'top-center' });
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again later.', {
        position: 'top-center',
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-fuchsia-600">
           Forgetpassword 
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit( handelforgetpassword)} className="space-y-5" noValidate>
             

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

           

            <Button
              type="submit"
              className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 transition text-white"
            >
               send Email
            </Button>

             
          </form>
        </Form>
      </div>
    </div>
  );
}
