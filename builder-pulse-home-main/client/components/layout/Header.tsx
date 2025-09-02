import React, { useState } from "react";
import Logo from "@/components/brand/Logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Search } from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";

const Header: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2">
          <Logo />
        </a>

        <div className="hidden md:flex items-center flex-1 max-w-2xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-10 bg-muted/30 border-border/50"
              placeholder="Search for Our Services."
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <a href="/signin">Log in</a>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="">Join for free</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>We’ll send an OTP for verification</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="w-24">
                    <Input value={"+91"} readOnly className="bg-muted/40" />
                  </div>
                  <Input
                    placeholder="Enter your mobile number"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Button className="w-full">Send OTP</Button>
                </div>
                <div className="pt-2">
                  <p className="text-sm text-muted-foreground mb-2">
                    Enter OTP
                  </p>
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                  <Button variant="secondary" className="mt-3 w-full">
                    Verify & Continue
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
};

export default Header;
