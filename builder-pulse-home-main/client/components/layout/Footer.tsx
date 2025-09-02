import React from "react";
import Logo from "@/components/brand/Logo";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo withWordmark />
            <p className="text-sm text-muted-foreground max-w-xs">
              CareerPath is democratising education, making it accessible to
              all. Join the revolution on India’s largest learning platform.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>Reach out to us</p>
              <p>Call +91 8585858585</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Blogs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Terms and conditions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Popular goals</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  IIT JEE
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  UPSC
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  SSC
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  CSIR UGC NET
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  NEET UG
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Study material</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  UPSC
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  NEET UG
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  CA Foundation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  JEE
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  SSC
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © 2025 Government of Jammu & Kashmir — Higher Education Department
          </p>
          <p>Built for: One-Stop Personalized Career & Education Advisor</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
