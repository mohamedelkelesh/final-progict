'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

// ✅ Schema مع شرط إن الكود لازم يكون 6 أرقام
const resetSchema = z.object({
  resetCode: z.string()
    .length(6, "Reset code must be 6 digits"),
});

type ResetFormFields = z.infer<typeof resetSchema>;

export default function ResetCodePage() {
  const router = useRouter();

  const form = useForm<ResetFormFields>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      resetCode: '',
    },
  });

  async function handleResetCode(values: ResetFormFields) {
    try {
      const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await res.json();
        // 🔍 اطبع الاستجابة

      if (data.status === 'Success') {
        toast.success('Code verified successfully!', { position: 'top-center' });
        router.push('/resetpassword');
      } else {
        toast.error(data.message || data.error || "Invalid code", { position: 'top-center' });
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
          Verify Reset Code
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleResetCode)} className="space-y-5" noValidate>
            {/* Reset Code Field */}
            <FormField
              control={form.control}
              name="resetCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reset Code</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormDescription>
                    Please enter the one-time code sent to your email.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white"
            >
              Submit
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
