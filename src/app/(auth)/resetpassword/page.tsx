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
const resetpaswordSchema = z.object({
   
  email: z
    .string()
    .nonempty("Email is required")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Invalid email"
    ),
  newPassword: z
    .string()
    .nonempty("newPassword is required")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "newPassword must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character."
    ), 
}) 
type RegisterFormFields = z.infer<typeof resetpaswordSchema>;

export default function Resetpassword() {
  const router = useRouter();

  const form = useForm<RegisterFormFields>({
    resolver: zodResolver(resetpaswordSchema),
    defaultValues: {
       
      email: '',
      newPassword: '',
      
    },
  });

  async function  handleresetpassword(values: RegisterFormFields) {
    try {
      const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
        method: 'Put',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();
console.log(data);

      if (data.token) {
         
        router.push('/login');
      } else {
        const readableMessage =
          data.statusMsg === 'Account Already Exists'
            ? 'This email is already registered. Please log in instead.'
            : data.message;

        toast.error(readableMessage, { position: 'top-center' });
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again later.', {
        position: 'top-left',
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-fuchsia-600">
           resetpassword 
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit( handleresetpassword)} className="space-y-5" noValidate>
             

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

            {/* Password */}
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>newPassword</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
 

            <Button
              type="submit"
              className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 transition text-white"
            >
              updat
            </Button>

             
          </form>
        </Form>
      </div>
    </div>
  );
}
