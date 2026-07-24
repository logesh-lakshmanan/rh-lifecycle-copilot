"use client";

import {
  ArrowUpRight,
  Bot,
  CalendarRange,
  ClipboardList,
  GitCompareArrows,
  Info,
  LayoutDashboard,
  ListTree,
  MessageSquareText,
  Route,
  Send,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  User,
} from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";

import {
  buildConversationSessionSummary,
  buildSessionActivity,
  createProductContextNotice,
  createSessionContext,
  getDynamicSuggestionCards,
  processLifecycleQuestion,
  type AssistantChatMessage,
  type AssistantSessionContext,
  type AssistantSuggestionCard,
  type LifecycleIntent,
} from "@/assistant";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type { KnowledgeProductSummary } from "@/knowledge";
import { cn } from "@/lib/utils";

interface LifecycleAssistantChatProps {
  productId: string;
  products: KnowledgeProductSummary[];
  onProductChange: (productId: string) => void;
  productName: string;
  productStatus?: KnowledgeProductSummary["status"];
  onTopicChange?: (topic: {
    question: string;
    intent: LifecycleIntent;
  }) => void;
}

const intentLabel: Record<LifecycleIntent, string> = {
  support_eligibility: "Support eligibility",
  lifecycle_status: "Lifecycle status",
  migration_guidance: "Migration guidance",
  risks: "Risk guidance",
  faq: "FAQ",
  portfolio_recommendations: "Portfolio recommendations",
  general: "General guidance",
};

const suggestionIcons: Record<string, ComponentType<{ className?: string }>> = {
  "support-eligibility": ShieldCheck,
  "migration-planning": Route,
  "lifecycle-timeline": CalendarRange,
  "risk-brief": TriangleAlert,
  "compare-products": GitCompareArrows,
  "portfolio-summary": LayoutDashboard,
  "escalation-path": MessageSquareText,
  "pilot-scope": ClipboardList,
  "business-impact": ListTree,
};

function TypingIndicator() {
  return (
    <div
      className="copilot-enter flex items-start gap-3"
      aria-live="polite"
      aria-label="Assistant is preparing a response"
    >
      <Avatar className="h-9 w-9 border bg-muted">
        <AvatarFallback className="bg-muted text-foreground">
          <Bot className="h-4 w-4" aria-hidden />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-2xl rounded-tl-md border bg-card px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="sr-only">
            Retrieving knowledge and running Decision Engine
          </span>
          <span className="typing-dot" />
          <span className="typing-dot animation-delay-150" />
          <span className="typing-dot animation-delay-300" />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Session context · KnowledgeService · Decision Engine
        </p>
      </div>
    </div>
  );
}

function SuggestionCards({
  cards,
  disabled,
  onSelect,
}: {
  cards: AssistantSuggestionCard[];
  disabled: boolean;
  onSelect: (prompt: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = suggestionIcons[card.id] ?? MessageSquareText;
        return (
          <button
            key={card.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(card.prompt)}
            className={cn(
              "group rounded-xl border bg-card p-4 text-left shadow-sm transition-all duration-200",
              "hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:pointer-events-none disabled:opacity-50"
            )}
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border bg-muted/60">
              <Icon className="h-4 w-4" aria-hidden />
            </div>
            <p className="text-sm font-semibold tracking-tight">{card.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {card.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function StructuredResponse({ message }: { message: AssistantChatMessage }) {
  const structured = message.structured;
  if (!structured) {
    return (
      <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
    );
  }

  const sections: Array<{ title: string; body: ReactNode }> = [
    {
      title: "Summary",
      body: (
        <p className="leading-relaxed text-muted-foreground">
          {structured.summary}
        </p>
      ),
    },
    {
      title: "Key Facts",
      body: (
        <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
          {structured.keyFacts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Recommended Action",
      body: (
        <p className="font-medium leading-relaxed text-foreground">
          {structured.recommendedAction}
        </p>
      ),
    },
    {
      title: "Business Impact",
      body: (
        <p className="leading-relaxed text-muted-foreground">
          {structured.businessImpact}
        </p>
      ),
    },
    {
      title: "Related Documentation",
      body:
        structured.relatedDocumentation.length > 0 ? (
          <ul className="space-y-2">
            {structured.relatedDocumentation.map((doc) => (
              <li key={doc.url}>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-2 hover:underline"
                >
                  {doc.title}
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
                <p className="text-[11px] text-muted-foreground">
                  {doc.description}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No related documents found.</p>
        ),
    },
    {
      title: "Next Steps",
      body: (
        <ol className="list-decimal space-y-1 pl-4 text-muted-foreground">
          {structured.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <div key={section.title} className="rounded-lg border bg-muted/15 p-3">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {section.title}
          </p>
          <div className="text-xs sm:text-sm">{section.body}</div>
        </div>
      ))}
    </div>
  );
}

function ChatMessageBubble({ message }: { message: AssistantChatMessage }) {
  const isUser = message.role === "user";

  if (message.isContextNotice) {
    return (
      <div className="copilot-enter flex justify-center">
        <div
          role="status"
          className="max-w-xl rounded-full border bg-muted/60 px-3 py-1.5 text-center text-[11px] text-muted-foreground"
        >
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "copilot-enter flex gap-3",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser ? (
        <Avatar className="mt-0.5 h-9 w-9 border bg-muted">
          <AvatarFallback className="bg-muted text-foreground">
            <Bot className="h-4 w-4" aria-hidden />
          </AvatarFallback>
        </Avatar>
      ) : null}

      <div
        className={cn(
          "max-w-[min(100%,44rem)] rounded-2xl px-4 py-3 text-sm shadow-sm",
          isUser
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md border bg-card"
        )}
      >
        {!isUser ? (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-[10px]">
              <Sparkles className="mr-1 h-3 w-3" aria-hidden />
              AI-assisted
              {message.intent ? ` · ${intentLabel[message.intent]}` : ""}
            </Badge>
            {typeof message.confidence === "number" ? (
              <Badge variant="outline" className="text-[10px] font-normal">
                Confidence {message.confidence}%
              </Badge>
            ) : null}
          </div>
        ) : null}

        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        ) : (
          <StructuredResponse message={message} />
        )}

        {!isUser && message.sources && message.sources.length > 0 ? (
          <p className="mt-3 text-[10px] text-muted-foreground">
            Knowledge sources: {message.sources.join(" · ")}
          </p>
        ) : null}

        <p
          className={cn(
            "mt-2 text-[10px]",
            isUser ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          {message.timestamp}
        </p>
      </div>

      {isUser ? (
        <Avatar className="mt-0.5 h-9 w-9 border bg-secondary">
          <AvatarFallback className="bg-secondary text-secondary-foreground">
            <User className="h-4 w-4" aria-hidden />
          </AvatarFallback>
        </Avatar>
      ) : null}
    </div>
  );
}

export function LifecycleAssistantChat({
  productId,
  products,
  onProductChange,
  productName,
  productStatus,
  onTopicChange,
}: LifecycleAssistantChatProps) {
  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [session, setSession] = useState<AssistantSessionContext>(() =>
    createSessionContext(productId)
  );
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const productSelectId = useId();
  const liveRegionId = useId();

  const suggestions = useMemo(
    () => getDynamicSuggestionCards(productId, session),
    [productId, session]
  );
  const summary = useMemo(
    () => buildConversationSessionSummary(productId, messages),
    [productId, messages]
  );
  const activity = useMemo(
    () => buildSessionActivity(productId, messages, session),
    [productId, messages, session]
  );

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isProcessing]);

  function handleProductChange(nextProductId: string) {
    if (nextProductId === productId) return;
    onProductChange(nextProductId);
    setSession((prev) => ({
      ...prev,
      activeProductId: nextProductId,
    }));
    setMessages((prev) => [
      ...prev,
      createProductContextNotice(nextProductId),
    ]);
  }

  function sendMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed || isProcessing) return;

    setHasStarted(true);
    setInput("");
    setIsProcessing(true);

    const turn = processLifecycleQuestion({
      productId,
      question: trimmed,
      session,
    });

    setSession(turn.session);
    onTopicChange?.({
      question: trimmed,
      intent: turn.assistantMessage.intent ?? "general",
    });

    setMessages((prev) => [...prev, turn.userMessage]);

    window.setTimeout(() => {
      setMessages((prev) => [...prev, turn.assistantMessage]);
      setIsProcessing(false);
    }, 750);
  }

  return (
    <Card className="overflow-hidden border shadow-sm">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border bg-card shadow-sm">
                <Bot className="h-4 w-4" aria-hidden />
              </span>
              Lifecycle Assistant
              <Badge variant="outline" className="font-normal">
                AI
              </Badge>
            </CardTitle>
            <CardDescription className="max-w-2xl">
              Context-aware guidance for {productName}. Follow-ups inherit this
              product automatically. Suggestions adapt to conversation history.
            </CardDescription>
          </div>

          <div className="w-full space-y-2 sm:w-[280px]">
            <Label htmlFor={productSelectId}>Product context</Label>
            <Select
              id={productSelectId}
              value={productId}
              onChange={(event) => handleProductChange(event.target.value)}
              aria-label="Select product context"
              disabled={isProcessing}
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.label}
                  {product.status === "placeholder" ? " (placeholder)" : ""}
                </option>
              ))}
            </Select>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={productStatus === "complete" ? "success" : "secondary"}
              >
                {productStatus ?? "unknown"} knowledge
              </Badge>
              <Badge variant="outline">
                {session.turns.length} turn
                {session.turns.length === 1 ? "" : "s"} remembered
              </Badge>
            </div>
          </div>
        </div>

        <div
          className="flex items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs text-muted-foreground"
          role="note"
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          <p>
            This feature uses AI technology. Do not include personal or other
            sensitive information. Always review AI-generated content prior to
            use.
          </p>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-h-[640px] flex-col">
            <div
              ref={scrollRef}
              className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6"
              aria-live="polite"
              aria-relevant="additions"
              id={liveRegionId}
            >
              {!hasStarted ? (
                <section
                  className="copilot-enter rounded-2xl border bg-muted/30 p-5 sm:p-6"
                  aria-labelledby="welcome-heading"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Welcome
                  </p>
                  <h3
                    id="welcome-heading"
                    className="mt-1 text-base font-semibold tracking-tight"
                  >
                    Context-aware lifecycle conversation
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    Ask naturally—follow-ups stay on {productName} without
                    repeating the product name. Dynamic prompts update as the
                    session progresses.
                  </p>
                  <Separator className="my-5" />
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">Suggested next questions</p>
                    <span className="text-[11px] text-muted-foreground">
                      Product + history aware
                    </span>
                  </div>
                  <SuggestionCards
                    cards={suggestions}
                    disabled={isProcessing}
                    onSelect={sendMessage}
                  />
                </section>
              ) : null}

              {messages.map((message) => (
                <ChatMessageBubble key={message.id} message={message} />
              ))}

              {isProcessing ? <TypingIndicator /> : null}
            </div>

            <div className="sticky bottom-0 z-10 border-t bg-card/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-card/85 sm:px-6">
              {hasStarted ? (
                <div className="mb-3 flex gap-2 overflow-x-auto pb-1 xl:hidden">
                  {suggestions.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      disabled={isProcessing}
                      onClick={() => sendMessage(card.prompt)}
                      className="shrink-0 rounded-full border bg-card px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-accent/40 disabled:opacity-50"
                    >
                      {card.title}
                    </button>
                  ))}
                </div>
              ) : null}
              <form
                className="space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage(input);
                }}
              >
                <Label htmlFor="lifecycle-assistant-input" className="sr-only">
                  Ask the Lifecycle Assistant
                </Label>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <Textarea
                    id="lifecycle-assistant-input"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder={`Ask a follow-up about ${productName}…`}
                    aria-describedby={liveRegionId}
                    disabled={isProcessing}
                    rows={2}
                    className="min-h-[72px] resize-none bg-background"
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage(input);
                      }
                    }}
                  />
                  <Button
                    type="submit"
                    className="sm:h-[72px] sm:px-5"
                    aria-label="Send message"
                    disabled={isProcessing || !input.trim()}
                  >
                    <Send className="h-4 w-4" />
                    <span className="ml-2 sm:sr-only lg:not-sr-only">Send</span>
                  </Button>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Enter to send · Context locked to {productName} · Session
                  memory on
                </p>
              </form>
            </div>
          </div>

          <aside className="hidden border-l bg-muted/10 p-4 xl:block">
            <div className="sticky top-4 space-y-5">
              <div>
                <p className="text-sm font-semibold">Dynamic suggestions</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Ranked from product context and prior intents.
                </p>
                <div className="mt-3 space-y-2">
                  {suggestions.map((card) => {
                    const Icon = suggestionIcons[card.id] ?? MessageSquareText;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        disabled={isProcessing}
                        onClick={() => sendMessage(card.prompt)}
                        className="flex w-full items-start gap-2 rounded-lg border bg-card px-3 py-2.5 text-left transition-colors hover:border-primary/30 hover:bg-accent/40 disabled:opacity-50"
                      >
                        <Icon
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground"
                          aria-hidden
                        />
                        <span>
                          <span className="block text-xs font-medium">
                            {card.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">
                            {card.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-semibold">Conversation summary</p>
                {summary ? (
                  <div className="mt-3 space-y-3 rounded-xl border bg-card p-3 text-xs text-muted-foreground">
                    <p className="leading-relaxed">{summary.narrative}</p>
                    <div>
                      <p className="font-medium text-foreground">Lifecycle</p>
                      <p>{summary.lifecycleStatus}</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Risks</p>
                      <ul className="mt-1 list-disc space-y-1 pl-4">
                        {summary.risks.map((risk) => (
                          <li key={risk}>{risk}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        Recommendations
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-4">
                        {summary.recommendations.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Escalation</p>
                      <p className="mt-1">{summary.escalationGuidance}</p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Start a conversation to generate a session summary.
                  </p>
                )}
              </div>

              <Separator />

              <div>
                <p className="text-sm font-semibold">Session activity</p>
                <ol className="mt-3 space-y-2">
                  {activity.map((event) => (
                    <li
                      key={event.id}
                      className="rounded-lg border bg-card px-3 py-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium">{event.label}</p>
                        <span className="text-[10px] text-muted-foreground">
                          {event.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                        {event.detail}
                      </p>
                    </li>
                  ))}
                </ol>
                {typeof messages.find((message) => message.confidence)?.confidence ===
                "number" ? (
                  <div className="mt-3 rounded-lg border bg-card p-3">
                    <p className="text-[11px] text-muted-foreground">
                      Latest confidence
                    </p>
                    <Progress
                      value={
                        [...messages]
                          .reverse()
                          .find((message) => typeof message.confidence === "number")
                          ?.confidence ?? 0
                      }
                      className="mt-2 h-1.5"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </CardContent>
    </Card>
  );
}
