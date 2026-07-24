"use client";

import { Bot, Send, User } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { sampleChatMessages } from "@/data/mock";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

const cannedResponses: Record<string, string> = {
  default:
    "Based on your portfolio mock data, I recommend prioritizing Extended Life and End of Life products first. Review the Lifecycle Explorer for details, then open a migration plan with your TAM.",
  eol: "Products reaching EOL within 6 months include OpenShift 4.12, Satellite 6.13, and related ODF 4.12. Prioritize upgrade windows and validate application compatibility.",
  rhel: "RHEL 7.9 is in Extended Life. A structured upgrade to RHEL 9 reduces long-term risk. Use Leapp for in-place upgrades where supported, or redeploy critical workloads.",
  rhv: "RHV Extended Life ends June 30, 2026. Migrate to OpenShift Virtualization with MTV. Start with inventory, networking/storage assessment, then a pilot migration.",
  risk: "Critical risks currently center on RHV 4.4 SP1, OpenStack 16.2, and Fuse 7.11. Leadership summary: 5 critical exposures, 12 upcoming EOL items, and 9 migrations planned.",
};

function pickResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("eol") || lower.includes("6 months")) return cannedResponses.eol;
  if (lower.includes("rhel")) return cannedResponses.rhel;
  if (lower.includes("rhv") || lower.includes("virtualization"))
    return cannedResponses.rhv;
  if (lower.includes("risk") || lower.includes("leadership"))
    return cannedResponses.risk;
  return cannedResponses.default;
}

interface ChatInterfaceProps {
  suggestions?: string[];
}

export function ChatInterface({ suggestions = [] }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChatMessages);
  const [input, setInput] = useState("");

  function sendMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: "Just now",
    };

    const assistantMessage: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      content: pickResponse(trimmed),
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card className="flex min-h-[520px] flex-col">
        <CardHeader>
          <CardTitle className="text-base">Lifecycle Copilot chat</CardTitle>
          <CardDescription>
            Ask about EOL timelines, migration paths, and portfolio risk
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <div className="flex-1 space-y-4 overflow-y-auto rounded-lg border bg-muted/20 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" && "flex-row-reverse"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    message.role === "assistant"
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  {message.role === "assistant" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>
                <div
                  className={cn(
                    "max-w-[80%] rounded-lg border px-3 py-2 text-sm",
                    message.role === "assistant"
                      ? "bg-card"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  <p>{message.content}</p>
                  <p
                    className={cn(
                      "mt-1 text-[10px]",
                      message.role === "assistant"
                        ? "text-muted-foreground"
                        : "text-primary-foreground/70"
                    )}
                  >
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a product lifecycle..."
              aria-label="Chat message"
            />
            <Button type="submit" size="icon" aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Suggested prompts</CardTitle>
          <CardDescription>
            From product AI context notes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {suggestions.length > 0 ? (
            suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="w-full rounded-lg border p-3 text-left text-sm transition-colors hover:bg-muted/50"
              >
                {suggestion}
              </button>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No suggested prompts available for this product.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
