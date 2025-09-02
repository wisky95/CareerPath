import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Bot, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function FloatingAI() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function handleAsk(e?: React.FormEvent) {
    if (e) e.preventDefault();
    toast({ title: "We are working on it" });
    setQ("");
    setOpen(false);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            size="icon"
            className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-br from-primary to-accent text-primary-foreground"
          >
            <Bot className="size-7" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Ask CareerPath AI</DialogTitle>
          </DialogHeader>
          <form className="flex gap-2" onSubmit={handleAsk}>
            <Input
              placeholder="Ask anything..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <Button type="submit" aria-label="Send">
              <Send className="mr-2 size-4" />
              Send
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">
            Reply preview: We are working on it
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
