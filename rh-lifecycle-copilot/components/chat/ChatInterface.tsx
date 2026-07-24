/**
 * Legacy chat shell retained for reference.
 * Prefer LifecycleAssistantChat, which routes every turn through the grounded
 * assistant orchestrator (KnowledgeService + Decision Engine + ResponseGenerator).
 *
 * Note: LifecycleAssistantChat now requires product selector props from
 * LifecycleCopilot. Prefer importing that component directly.
 */

export { LifecycleAssistantChat as ChatInterface } from "@/components/chat/LifecycleAssistantChat";
