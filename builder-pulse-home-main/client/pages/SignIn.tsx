import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function SignIn() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-lg rounded-2xl border border-border/50 bg-card/40 p-6 md:p-10">
        <h1 className="text-2xl font-bold mb-2">Sign in to CareerPath</h1>
        <p className="text-sm text-muted-foreground mb-6">
          We’ll send an OTP for verification
        </p>

        <div className="flex gap-2 mb-4">
          <div className="w-28">
            <Input value={"+91"} readOnly className="bg-muted/40" />
          </div>
          <Input
            placeholder="Enter your mobile number"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <Button className="w-full mb-4">Send OTP</Button>

        <p className="text-sm text-muted-foreground mb-2">Enter OTP</p>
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
        <Button variant="secondary" className="mt-4 w-full">
          Verify & Continue
        </Button>
      </div>
    </div>
  );
}
