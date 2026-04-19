"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Logo } from "@/shared/ui";
import { ROUTES } from "@/shared/config";
import { LoginForm } from "@/features/auth";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/ui/shadcn/card";

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-dark-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <Link href={ROUTES.home}>
            <Logo variant="light" size="lg" className="inline-block" />
          </Link>
        </div>

        <Card className="border-white/10 bg-dark-700">
          <CardHeader className="text-center">
            <CardTitle className="font-heading text-2xl text-white">Вход</CardTitle>
            <CardDescription className="text-white/50">
              Войдите в свой аккаунт для доступа к платформе
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
