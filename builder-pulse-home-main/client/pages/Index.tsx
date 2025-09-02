import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  BookOpen,
  Building2,
  GraduationCap,
  Landmark,
  Library,
  LineChart,
  Phone,
  Smartphone,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

const SubscriptionPlansDialog = () => {
  const [plan, setPlan] = useState<string>("1m");
  const plans = [
    { id: "1m", label: "1 Month", price: "X Rupees" },
    { id: "3m", label: "3 Months", price: "X Rupees" },
    { id: "1y", label: "1 Year", price: "X Rupees" },
  ];
  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Premium subscription</DialogTitle>
      </DialogHeader>
      <p className="text-sm text-muted-foreground mb-4">
        Choose Your Premium Plan and Get a Personalized Career Guide Tailored to
        Your Stream and Subjects
      </p>
      <div className="grid grid-cols-3 gap-3">
        {plans.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlan(p.id)}
            className={cn(
              "rounded-lg border p-3 text-left bg-card/40 transition-colors",
              plan === p.id
                ? "ring-2 ring-primary border-transparent"
                : "border-border/50 hover:bg-card",
            )}
          >
            <div className="text-sm font-medium leading-tight">{p.label}</div>
            <div className="text-xs text-muted-foreground">{p.price}</div>
          </button>
        ))}
      </div>
      <Button className="mt-4 w-full">Unlock premium access</Button>
    </DialogContent>
  );
};

const TrackFlow: React.FC = () => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [choice, setChoice] = useState<string>("distance");
  const [c10, setC10] = useState("");
  const [c12, setC12] = useState("");
  const [gpa, setGpa] = useState("");
  const [stream, setStream] = useState("pcm");
  const [subjects, setSubjects] = useState("");

  return (
    <>
      <button
        className="w-full text-center cursor-pointer select-none"
        aria-label="Open track flow"
        onClick={() => setStep(1)}
      >
        <LineChart className="mx-auto mb-2" />
        <p className="text-xs text-muted-foreground">Track</p>
      </button>

      <Dialog open={step === 1} onOpenChange={(o) => setStep(o ? 1 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Tell us about you</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Enter your basic information to personalise tracking
            </p>
            <Input
              placeholder="Class 10 marks / GPA"
              value={c10}
              onChange={(e) => setC10(e.target.value)}
            />
            <Input
              placeholder="Class 12 marks / GPA"
              value={c12}
              onChange={(e) => setC12(e.target.value)}
            />
            <Input
              placeholder="Overall GPA (optional)"
              value={gpa}
              onChange={(e) => setGpa(e.target.value)}
            />

            <div className="pt-1">
              <p className="text-sm mb-2 text-muted-foreground">
                Your stream / subjects
              </p>
              <RadioGroup
                value={stream}
                onValueChange={setStream}
                className="grid grid-cols-3 gap-2"
              >
                <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                  <RadioGroupItem value="pcm" id="stream-pcm" />
                  <Label htmlFor="stream-pcm" className="text-sm">
                    PCM
                  </Label>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                  <RadioGroupItem value="pcb" id="stream-pcb" />
                  <Label htmlFor="stream-pcb" className="text-sm">
                    PCB
                  </Label>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                  <RadioGroupItem value="other" id="stream-other" />
                  <Label htmlFor="stream-other" className="text-sm">
                    Other
                  </Label>
                </div>
              </RadioGroup>
              {stream === "other" && (
                <Input
                  className="mt-2"
                  placeholder="List your Class 12 subjects"
                  value={subjects}
                  onChange={(e) => setSubjects(e.target.value)}
                />
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setStep(0)}>
                Cancel
              </Button>
              <Button onClick={() => setStep(2)}>Continue</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 2} onOpenChange={(o) => setStep(o ? 2 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select colleges</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "distance", label: "According to Distance" },
              { id: "stream", label: "According to Your Stream" },
              { id: "govt", label: "Government Colleges" },
              { id: "private", label: "Private Colleges" },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setChoice(o.id)}
                className={cn(
                  "rounded-lg border p-3 text-left bg-card/40",
                  choice === o.id
                    ? "ring-2 ring-primary border-transparent"
                    : "border-border/50 hover:bg-card",
                )}
              >
                <div className="text-sm font-medium leading-tight">
                  {o.label}
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(0)}>Explore colleges</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const Hero = () => (
  <section className="container py-10 md:py-16 grid md:grid-cols-2 gap-8 items-center">
    <div className="space-y-5">
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
        Your Information, Our Analysis – Building a Brighter Future!
      </h1>
      <p className="text-muted-foreground">
        Over 10 crore learners trust us for their preparation
      </p>
      <div className="rounded-lg border border-border/60 bg-card/40 p-3 backdrop-blur">
        <p className="text-sm text-muted-foreground mb-2">
          We’ll send an OTP for verification
        </p>
        <div className="flex gap-2">
          <div className="w-28">
            <Input value={"+91"} readOnly className="bg-muted/40" />
          </div>
          <Input placeholder="Enter your mobile number" inputMode="numeric" />
          <Button className="shrink-0">Join for free</Button>
        </div>
      </div>
    </div>
    <div className="hidden md:block">
      <div className="relative mx-auto max-w-md">
        <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-primary/30 blur-2xl" />
        <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-accent/30 blur-2xl" />
        <div className="relative rounded-2xl border border-border/50 bg-card p-6 shadow-xl">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="rounded-xl bg-muted/40 p-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      className="w-full text-center cursor-pointer select-none"
                      aria-label="Open Personalised preferences"
                    >
                      <Target className="mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">
                        Personalised
                      </p>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Personalised recommendations</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm mb-2 text-muted-foreground">
                          Basic education
                        </p>
                        <RadioGroup
                          defaultValue="12th"
                          className="grid grid-cols-2 gap-2"
                        >
                          <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                            <RadioGroupItem value="10th" id="ed-10" />
                            <Label htmlFor="ed-10" className="text-sm">
                              Class 10
                            </Label>
                          </div>
                          <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                            <RadioGroupItem value="12th" id="ed-12" />
                            <Label htmlFor="ed-12" className="text-sm">
                              Class 12
                            </Label>
                          </div>
                          <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                            <RadioGroupItem value="ug" id="ed-ug" />
                            <Label htmlFor="ed-ug" className="text-sm">
                              Undergraduate
                            </Label>
                          </div>
                          <div className="flex items-center gap-2 rounded-md border border-border/50 bg-card/40 p-2">
                            <RadioGroupItem value="pg" id="ed-pg" />
                            <Label htmlFor="ed-pg" className="text-sm">
                              Graduate/Postgrad
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                      <div>
                        <p className="text-sm mb-2 text-muted-foreground">
                          Your interests
                        </p>
                        <Input placeholder="e.g., Engineering, Banking, Arts" />
                      </div>
                      <div className="flex justify-end">
                        <Button>Save</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <div className="text-center">
              <div className="rounded-xl bg-muted/40 p-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      className="w-full text-center cursor-pointer select-none"
                      aria-label="Open premium plans"
                    >
                      <Smartphone className="mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">
                        Book Mentor Meeting
                      </p>
                    </button>
                  </DialogTrigger>
                  <SubscriptionPlansDialog />
                </Dialog>
              </div>
            </div>
            <div className="text-center">
              <div className="rounded-xl bg-muted/40 p-4">
                <TrackFlow />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

type GoalIcon = React.ComponentType<{ className?: string }>;

const FindCollegeFlowCard: React.FC<{ title: string; Icon: GoalIcon }> = ({
  title,
  Icon,
}) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [category, setCategory] = useState<string>("eligibility");
  const [sub, setSub] = useState<string | null>(null);

  const categories = [
    { id: "eligibility", label: "Academic Eligibility" },
    { id: "location", label: "Location & Accessibility" },
    { id: "affiliation", label: "Affiliation & Accreditation" },
    { id: "course", label: "Course & Stream Availability" },
    { id: "fees", label: "Fees & Scholarships" },
    { id: "infrastructure", label: "Infrastructure & Facilities" },
    { id: "placement", label: "Placement & Career Opportunities" },
    { id: "extracurricular", label: "Extra-curricular & Growth Opportunities" },
  ] as const;

  const subByCategory: Record<string, string[]> = {
    eligibility: [
      "Minimum marks in 10th/12th or GPA requirement",
      "Required subjects for the chosen stream (Science, Commerce, Arts)",
      "Entrance exam scores (JEE, NEET, CLAT, etc.)",
    ],
    location: [
      "City or state preference",
      "Distance from home",
      "Availability of transport or hostels",
    ],
    affiliation: [
      "Recognized by UGC, AICTE, or relevant authority",
      "Accreditation grade (NAAC/NIRF ranking)",
    ],
    course: [
      "Specific courses or specializations offered",
      "Duration and syllabus relevance",
    ],
    fees: [
      "Tuition fees and other expenses",
      "Availability of scholarships, financial aid, or loans",
    ],
    infrastructure: [
      "Labs, libraries, sports facilities",
      "Campus safety and environment",
      "Hostel/accommodation options",
    ],
    placement: [
      "Campus placement records",
      "Industry tie-ups and internships",
      "Alumni network",
    ],
    extracurricular: [
      "Clubs, societies, workshops",
      "Cultural and technical events",
    ],
  };

  const categoryLabel =
    categories.find((c) => c.id === category)?.label ?? category;

  return (
    <>
      <button
        className="block w-full focus:outline-none"
        onClick={() => setStep(1)}
      >
        <Card className="group cursor-pointer border-border/50 bg-card/40 p-5 hover:bg-card transition-colors transform-gpu transition-transform will-change-transform hover:scale-[1.02] hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground leading-none">
                Popular goal
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-background p-3 text-muted-foreground group-hover:text-foreground">
              <Icon />
            </div>
          </div>
        </Card>
      </button>

      <Dialog open={step === 1} onOpenChange={(o) => setStep(o ? 1 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select a category</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCategory(c.id);
                  setStep(2);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{c.label}</div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 2} onOpenChange={(o) => setStep(o ? 2 : 0)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Select a sub-option</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2 max-h-[60vh] overflow-auto pr-1">
            {(subByCategory[category] || []).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSub(s);
                  setStep(3);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{s}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(0)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 3} onOpenChange={(o) => setStep(o ? 3 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>We are working on it</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Selected: {categoryLabel} — {sub}.
          </p>
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button
              onClick={() => {
                toast({ title: "We are working on it" });
                setStep(0);
              }}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const VirtualLibraryFlowCard: React.FC<{ title: string; Icon: GoalIcon }> = ({
  title,
  Icon,
}) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [choice, setChoice] = useState<string>("arts");
  return (
    <>
      <button
        className="block w-full focus:outline-none"
        onClick={() => setStep(1)}
      >
        <Card className="group cursor-pointer border-border/50 bg-card/40 p-5 hover:bg-card transition-colors transform-gpu transition-transform will-change-transform hover:scale-[1.02] hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground leading-none">
                Popular goal
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-background p-3 text-muted-foreground group-hover:text-foreground">
              <Icon />
            </div>
          </div>
        </Card>
      </button>

      <Dialog open={step === 1} onOpenChange={(o) => setStep(o ? 1 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {[
              { id: "arts", label: "Arts and Humanities" },
              { id: "science", label: "Science and Technology" },
              { id: "research", label: "Research Papers" },
              { id: "mock", label: "Previous Year Papers" },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setChoice(o.id);
                  setStep(2);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{o.label}</div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 2} onOpenChange={(o) => setStep(o ? 2 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>We are working on it</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Thanks for choosing: {choice}. This feature is coming soon.
          </p>
          <div className="flex justify-end">
            <Button onClick={() => setStep(0)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const GovernmentExamsFlowCard: React.FC<{ title: string; Icon: GoalIcon }> = ({
  title,
  Icon,
}) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [category, setCategory] = useState<string>("banking");
  const [exam, setExam] = useState<string | null>(null);
  const [action, setAction] = useState<string | null>(null);

  const categories = [
    { id: "banking", label: "Banking & Finance" },
    { id: "civil", label: "Civil Services / Administrative" },
    { id: "teaching", label: "Teaching & Education" },
    { id: "defense", label: "Defense & Armed Forces" },
    { id: "railways", label: "Railways" },
    { id: "law", label: "Law & Judiciary" },
    { id: "medical", label: "Medical & Allied" },
    { id: "engineering", label: "Engineering / Technical" },
    { id: "police", label: "Police & Paramilitary" },
    { id: "misc", label: "Miscellaneous / Other Government Jobs" },
  ] as const;

  const examsByCategory: Record<string, string[]> = {
    banking: [
      "IBPS PO / Clerk / SO",
      "SBI PO / Clerk / SO",
      "RBI Grade B / RBI Assistant",
      "NABARD Grade A / B",
      "SEBI Grade A / Officer Exam",
      "LIC AAO / LIC ADO",
    ],
    civil: [
      "UPSC Civil Services (IAS, IPS, IFS, IRS)",
      "State PSC Exams (State Administrative Services)",
      "SSC CGL / CHSL / JE / Stenographer / MTS",
      "CAPF (Central Armed Police Forces) Exams",
      "UPSC NDA / CDS",
    ],
    teaching: [
      "CTET (Central Teacher Eligibility Test)",
      "State TETs (Teacher Eligibility Test)",
      "UGC NET / CSIR NET",
      "JRF (Junior Research Fellowship)",
    ],
    defense: [
      "NDA (National Defence Academy)",
      "CDS (Combined Defence Services)",
      "AFCAT (Air Force Common Admission Test)",
      "Indian Coast Guard Exams",
      "Indian Navy & Army Recruitment Exams",
    ],
    railways: [
      "RRB NTPC / Group D / JE / ALP",
      "Railway Recruitment Exams for various posts",
    ],
    law: [
      "CLAT (Common Law Admission Test) – for Law Universities",
      "AILET (All India Law Entrance Test)",
      "Judicial Services Exams (State-Level)",
    ],
    medical: ["NEET (UG & PG)", "AIIMS MBBS / PG", "JIPMER MBBS / PG"],
    engineering: [
      "JEE Main / Advanced (for government engineering colleges)",
      "GATE (for PSU jobs & higher studies)",
      "PSUs Recruitment Exams (like ONGC, BHEL, NTPC)",
    ],
    police: [
      "SSC GD Constable",
      "CAPF Assistant Commandant",
      "State Police Recruitment Exams",
    ],
    misc: [
      "Postal Exams (India Post GDS / Postal Assistant)",
      "Food Corporation of India (FCI) Exams",
      "UPSC EPFO / ESIC Exams",
      "State Government Exams (clerks, assistants, officers)",
    ],
  };

  return (
    <>
      <button
        className="block w-full focus:outline-none"
        onClick={() => setStep(1)}
      >
        <Card className="group cursor-pointer border-border/50 bg-card/40 p-5 hover:bg-card transition-colors transform-gpu transition-transform will-change-transform hover:scale-[1.02] hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground leading-none">
                Popular goal
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-background p-3 text-muted-foreground group-hover:text-foreground">
              <Icon />
            </div>
          </div>
        </Card>
      </button>

      <Dialog open={step === 1} onOpenChange={(o) => setStep(o ? 1 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select a type</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCategory(c.id);
                  setStep(2);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{c.label}</div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 2} onOpenChange={(o) => setStep(o ? 2 : 0)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Select an exam</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2 max-h-[60vh] overflow-auto pr-1">
            {(examsByCategory[category] || []).map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => {
                  setExam(e);
                  setStep(3);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{e}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(0)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 3} onOpenChange={(o) => setStep(o ? 3 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choose an option</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {[
              { id: "pattern", label: "See the pattern of exam" },
              { id: "syllabus", label: "Download sellebus" },
              { id: "pyqs", label: "Download pyqs" },
              { id: "dates", label: "Exam dates" },
              { id: "result", label: "Result" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setAction(opt.label);
                  setStep(4);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{opt.label}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={() => setStep(0)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 4} onOpenChange={(o) => setStep(o ? 4 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>We are working on it</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Selected: {exam} — {action}.
          </p>
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(3)}>
              Back
            </Button>
            <Button
              onClick={() => {
                toast({ title: "We are working on it" });
                setStep(0);
              }}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const MockPyqFlowCard: React.FC<{ title: string; Icon: GoalIcon }> = ({
  title,
  Icon,
}) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [stream, setStream] = useState<
    | "science"
    | "commerce"
    | "arts"
    | "vocational"
    | "skill"
    | "allied"
    | "emerging"
  >("science");

  const streamList = [
    { id: "science", label: "Science Stream" },
    { id: "commerce", label: "Commerce Stream" },
    { id: "arts", label: "Arts / Humanities Stream" },
    { id: "vocational", label: "Vocational / Professional Streams" },
    { id: "skill", label: "Skill-based / Technical Education" },
    { id: "allied", label: "Allied / Interdisciplinary Streams" },
    { id: "emerging", label: "Emerging / Specialized Streams" },
  ] as const;

  const streamContent: Record<string, { title: string; items: string[] }[]> = {
    science: [
      {
        title: "Medical/Biology",
        items: [
          "MBBS",
          "BDS",
          "Nursing",
          "Pharmacy",
          "Physiotherapy",
          "Biotechnology",
          "Genetics",
          "Microbiology",
          "Botany",
          "Zoology",
        ],
      },
      {
        title: "Non-Medical/Mathematics",
        items: [
          "Engineering",
          "Architecture",
          "Computer Science",
          "Data Science",
          "Statistics",
          "Physics",
          "Chemistry",
          "Mathematics",
        ],
      },
      {
        title: "Applied Sciences",
        items: [
          "Environmental Science",
          "Forensic Science",
          "Nanotechnology",
          "Agricultural Science",
        ],
      },
    ],
    commerce: [
      {
        title: "Accounting & Finance",
        items: [
          "B.Com",
          "Chartered Accountancy (CA)",
          "Cost Accountancy (CMA)",
          "Financial Planning",
        ],
      },
      {
        title: "Business & Management",
        items: [
          "BBA",
          "MBA",
          "Business Analytics",
          "Marketing",
          "Human Resources",
          "Entrepreneurship",
        ],
      },
      {
        title: "Economics & Analytics",
        items: [
          "Economics",
          "Actuarial Science",
          "Statistics",
          "Data Analytics",
        ],
      },
    ],
    arts: [
      {
        title: "Social Sciences",
        items: [
          "History",
          "Political Science",
          "Sociology",
          "Anthropology",
          "Geography",
          "Psychology",
        ],
      },
      {
        title: "Languages & Literature",
        items: [
          "English",
          "Hindi",
          "Sanskrit",
          "Regional Languages",
          "Comparative Literature",
        ],
      },
      {
        title: "Creative & Performing Arts",
        items: [
          "Fine Arts",
          "Fashion Design",
          "Music",
          "Dance",
          "Theater",
          "Film Studies",
        ],
      },
      {
        title: "Law & Public Policy",
        items: ["LLB", "Public Administration", "International Relations"],
      },
    ],
    vocational: [
      { title: "Hospitality & Tourism", items: ["Hotel Management"] },
      { title: "Event Management", items: [] },
      { title: "Aviation / Pilot Training", items: [] },
      { title: "Maritime Studies / Nautical Science", items: [] },
      { title: "Animation & Multimedia", items: [] },
      { title: "Interior Design", items: [] },
    ],
    skill: [
      { title: "IT & Software Development", items: [] },
      { title: "Cybersecurity", items: [] },
      { title: "Web & App Development", items: [] },
      { title: "Graphic Design & UX/UI", items: [] },
      { title: "Artificial Intelligence / Machine Learning", items: [] },
      { title: "Robotics & Automation", items: [] },
    ],
    allied: [
      { title: "Environmental Studies", items: [] },
      { title: "Sports Science & Physical Education", items: [] },
      { title: "Agriculture & Horticulture", items: [] },
      { title: "Forestry & Wildlife", items: [] },
      { title: "Journalism & Mass Communication", items: [] },
      { title: "Education / Teaching", items: [] },
    ],
    emerging: [
      { title: "Data Science & Analytics", items: [] },
      { title: "AI & Robotics", items: [] },
      { title: "Blockchain Technology", items: [] },
      { title: "Space Science & Astronomy", items: [] },
      { title: "Game Design & Development", items: [] },
    ],
  };
  const [catIndex, setCatIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const toggleSubject = (s: string) =>
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
  return (
    <>
      <button
        className="block w-full focus:outline-none"
        onClick={() => setStep(1)}
      >
        <Card className="group cursor-pointer border-border/50 bg-card/40 p-5 hover:bg-card transition-colors transform-gpu transition-transform will-change-transform hover:scale-[1.02] hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <p className="font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground leading-none">
                Popular goal
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-background p-3 text-muted-foreground group-hover:text-foreground">
              <Icon />
            </div>
          </div>
        </Card>
      </button>

      <Dialog open={step === 1} onOpenChange={(o) => setStep(o ? 1 : 0)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select a stream</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {streamList.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setStream(o.id);
                  setStep(2);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{o.label}</div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 2} onOpenChange={(o) => setStep(o ? 2 : 0)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Choose a category</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            {streamContent[stream].map((sec, idx) => (
              <button
                key={sec.title}
                type="button"
                onClick={() => {
                  setCatIndex(idx);
                  setSelected([]);
                  setStep(3);
                }}
                className="rounded-lg border border-border/50 bg-card/40 p-3 text-left hover:bg-card"
              >
                <div className="text-sm font-medium">{sec.title}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(0)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={step === 3} onOpenChange={(o) => setStep(o ? 3 : 0)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Select subjects</DialogTitle>
          </DialogHeader>
          {catIndex !== null && (
            <div className="space-y-3 max-h-[60vh] overflow-auto pr-1">
              {(streamContent[stream][catIndex]?.items ?? []).length > 0 ? (
                streamContent[stream][catIndex].items.map((s) => (
                  <label
                    key={s}
                    className="flex items-center gap-3 rounded-md border border-border/50 bg-card/40 p-2"
                  >
                    <Checkbox
                      checked={selected.includes(s)}
                      onCheckedChange={() => toggleSubject(s)}
                    />
                    <span className="text-sm">{s}</span>
                  </label>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  We are working on it for this category.
                </p>
              )}
            </div>
          )}
          <div className="flex justify-between pt-3">
            <Button variant="ghost" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button
              onClick={() => {
                toast({ title: "We are working on it" });
                setStep(0);
              }}
            >
              Confirm
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const Goals = () => (
  <section className="container py-10">
    <div className="mb-4">
      <h2 className="text-xl font-semibold">Select your goal / exam</h2>
      <p className="text-sm text-muted-foreground">
        200+ exams available for your preparation
      </p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[
        { title: "FIND COLLEGE", icon: Landmark },
        { title: "SCHOLERSHIPS", icon: GraduationCap },
        { title: "VIRTUAL LIBRARY", icon: Library },
        { title: "TAKE A MOCK TEST.", icon: Building2 },
        { title: "GOVERNMENT EXAMS", icon: Building2 },
        { title: "CAT & other MBA entrance tests", icon: BookOpen },
        { title: "CBSE class 12", icon: BookOpen },
        { title: "CA Intermediate", icon: BookOpen },
      ].map(({ title, icon: Icon }) =>
        title === "FIND COLLEGE" ? (
          <FindCollegeFlowCard
            key={title}
            title={title}
            Icon={Icon as GoalIcon}
          />
        ) : title === "VIRTUAL LIBRARY" ? (
          <VirtualLibraryFlowCard
            key={title}
            title={title}
            Icon={Icon as GoalIcon}
          />
        ) : title === "TAKE A MOCK TEST." ? (
          <MockPyqFlowCard key={title} title={title} Icon={Icon as GoalIcon} />
        ) : title === "GOVERNMENT EXAMS" ? (
          <GovernmentExamsFlowCard
            key={title}
            title={title}
            Icon={Icon as GoalIcon}
          />
        ) : (
          <Link key={title} to="/signin" className="block focus:outline-none">
            <Card className="group cursor-pointer border-border/50 bg-card/40 p-5 hover:bg-card transition-colors transform-gpu transition-transform will-change-transform hover:scale-[1.02] hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <p className="font-semibold leading-tight">{title}</p>
                  <p className="mt-1 text-xs text-muted-foreground leading-none">
                    Popular goal
                  </p>
                </div>
                <div className="rounded-lg border border-border/50 bg-background p-3 text-muted-foreground group-hover:text-foreground">
                  <Icon />
                </div>
              </div>
            </Card>
          </Link>
        ),
      )}
    </div>
    <div className="mt-4">
      <Button variant="outline" asChild>
        <Link to="/goals">See all goals (200+)</Link>
      </Button>
    </div>
  </section>
);

const Centres = () => (
  <section className="container py-10">
    <div className="rounded-2xl border border-border/50 bg-card/40 p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-2 items-center">
        <div>
          <p className="uppercase text-xs tracking-widest text-primary mb-2">
            Introducing
          </p>
          <h3 className="text-2xl font-bold mb-2">
            CareerPath Centres for IIT JEE and NEET UG
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Admissions open in Kota, Delhi, Chandigarh, Sikar, Indore and 20+
            other cities!
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground mb-4">
            <li>Learn from top educators in your city</li>
            <li>In-person classes & doubt solving</li>
            <li>Bonus access to online learning</li>
          </ul>
          <Button asChild>
            <Link to="/centres">Find a centre</Link>
          </Button>
        </div>
        <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-primary/30 to-transparent border border-border/40" />
      </div>
    </div>
  </section>
);

const FeatureCards = () => (
  <section className="container py-10 grid gap-6 md:grid-cols-3">
    {[
      {
        title: "Daily live classes",
        desc: "Chat with educators, ask questions, answer live polls, and get your doubts cleared while the class is going on",
        icon: Smartphone,
      },
      {
        title: "Practice and revise",
        desc: "Learning isn't just limited to classes with our practice section, mock tests and lecture notes shared as PDFs for your revision",
        icon: BookOpen,
      },
      {
        title: "Learn anytime, anywhere",
        desc: "One subscription gets you access to all our live and recorded classes to watch from the comfort of any of your devices",
        icon: Phone,
      },
    ].map(({ title, desc, icon: Icon }) => (
      <Card key={title} className="border-border/50 bg-card/40 p-6">
        <Icon className="mb-3" />
        <h4 className="font-semibold mb-1">{title}</h4>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </Card>
    ))}
  </section>
);

const AppPromo = () => (
  <section className="container py-10">
    <div className="rounded-2xl border border-border/50 bg-card/40 p-6 md:p-10">
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold mb-2">Get the learning app</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Download lessons and learn anytime, anywhere with the CareerPath app
          </p>
          <div className="flex gap-3">
            <Button variant="secondary">App Store</Button>
            <Button variant="secondary">Google Play</Button>
          </div>
        </div>
        <div className="aspect-[10/19] mx-auto w-56 rounded-[2rem] border border-border/50 bg-gradient-to-br from-background to-muted/40 shadow-inner" />
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="container py-10">
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-border/50 bg-card/40 p-6">
        <h3 className="text-2xl font-bold mb-4">
          Start learning with CareerPath
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Get unlimited access to structured courses & doubt clearing sessions
        </p>
        <Button>Start learning</Button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Exam categories", value: "60+" },
          { label: "Daily live classes", value: "1.5k+" },
          { label: "Mins. watched", value: "3.2B+" },
          { label: "Educators", value: "14k+" },
          { label: "Video lessons", value: "1M+" },
        ].map(({ label, value }) => (
          <Card key={label} className="border-border/50 bg-card/40 p-4">
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Goals />
      <Centres />
      <FeatureCards />
      <AppPromo />
      <Stats />
    </div>
  );
}
