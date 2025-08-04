import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Header from "@/components/ui/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner";
import {
  Github,
  Mail,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AiCareerLift",
  description: "Your AI-powered career guide",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* Header */}
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

            {/* Footer */}
            <footer className="bg-muted/50 border-t border-border py-12 text-sm">
              <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left text-muted-foreground">
                
                {/* Column 1: About */}
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground">AiCareerLift</h4>
                  <p>
                    Empowering careers with AI-driven tools for guidance, resume building,
                    and mock interview prep. Built for students and professionals.
                  </p>
                  <div className="flex justify-center md:justify-start gap-4 mt-3">
                    <a
                      href="https://github.com/prajwalps"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <Github className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                    <a href="mailto:prajwal@example.com" aria-label="Email">
                      <Mail className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                    <a
                      href="https://linkedin.com/in/prajwalps"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                    <a
                      href="https://instagram.com/prajwalps"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                    <a
                      href="https://facebook.com/prajwalps"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                    <a
                      href="https://twitter.com/prajwalps"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                    >
                      <Twitter className="h-5 w-5 hover:text-primary transition-colors" />
                    </a>
                  </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
                  <ul className="space-y-1">
                    <li>
                      <Link href="/dashboard" className="hover:underline hover:text-primary">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link href="/faq" className="hover:underline hover:text-primary">
                        FAQs
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="hover:underline hover:text-primary">
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Credits */}
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground">Credits</h4>
                  <p>
                    Developed by{" "}
                    <span className="font-medium text-primary">Prajwal P S</span>
                  </p>
                  <p>Oxford College of Computer Applications</p>
                  <p className="text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} AiCareerLift. All rights reserved.
                  </p>
                </div>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
