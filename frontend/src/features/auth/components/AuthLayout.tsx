
import type { ReactNode } from 'react';
import { Sparkles, ShieldCheck, Zap, Layers } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
}

export function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">

      {/* Left Branding Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-sidebar p-10 text-sidebar-foreground lg:flex">

        {/* Background Decoration */}
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-indigo-500/10 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Sparkles size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            OpsPilot
          </span>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Manage your operations.
            <span className="mt-2 block text-blue-500">
              Work smarter with OpsPilot.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-sidebar-foreground/70">
            A centralized workspace to manage requests,
            streamline workflows, and keep your team
            working together.
          </p>

          {/* Features */}
          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-sidebar-accent">
                <Layers size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="font-semibold">Centralized workspace</p>
                <p className="text-sm text-sidebar-foreground/60">
                  Everything organized in one place.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-sidebar-accent">
                <Zap size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="font-semibold">Streamlined workflows</p>
                <p className="text-sm text-sidebar-foreground/60">
                  Make everyday operations simpler.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-sidebar-accent">
                <ShieldCheck size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="font-semibold">Secure by design</p>
                <p className="text-sm text-sidebar-foreground/60">
                  Keep your workspace protected.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-sm text-sidebar-foreground/50">
          © {new Date().getFullYear()} OpsPilot. All rights reserved.
        </div>
      </div>

      {/* Right Authentication Panel */}
      <div className="flex min-h-screen flex-col">

        {/* Mobile Logo */}
        <div className="flex items-center gap-2 p-6 lg:hidden">
          <div className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Sparkles size={20} />
          </div>

          <span className="text-xl font-bold">OpsPilot</span>
        </div>

        {/* Form Area */}
        <main className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">

            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                {title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>

            {children}

          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 pb-6 text-center text-xs text-muted-foreground">
          Secure authentication powered by OpsPilot
        </footer>

      </div>
    </div>
  );
}
