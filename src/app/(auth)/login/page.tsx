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
  password: z
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character."
    ), 
}) 
type RegisterFormFields = z.infer<typeof loginSchema>;

export default function Login() {
  const router = useRouter();

  const form = useForm<RegisterFormFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
       
      email: '',
      password: '',
      
    },
  });

  async function  handleLogin(values: RegisterFormFields) {
    try {
      const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (data.message === 'success') {
        toast.success('Account created successfully!', { position: 'top-center' });
        router.push('/');
      } else {
        const readableMessage =
          data.message === 'Account Already Exists'
            ? 'This email is already registered. Please log in instead.'
            : data.message;

        toast.error(readableMessage, { position: 'top-left' });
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
           Login 
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit( handleLogin)} className="space-y-5" noValidate>
             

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
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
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
              Sign in
            </Button>

            <p className="text-sm text-center mt-4">
               Create an Account{' '}
              <a href="/register" className="text-fuchsia-600 hover:underline">
                register
              </a>
            </p>
            <p className="text-sm text-center mt-4">
              Forgot your password?{' '}
              <a href="/forgetpassword" className="text-fuchsia-600 hover:underline">
              for git
              </a>
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
}
