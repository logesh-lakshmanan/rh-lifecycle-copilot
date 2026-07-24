export type {
  AssistantChatMessage,
  AssistantGeneratedResponse,
  AssistantGuidanceSections,
  AssistantRecommendation,
  AssistantSessionContext,
  AssistantStructuredSections,
  AssistantSuggestionCard,
  ConversationSessionSummary,
  ConversationTurnMemory,
  GroundedContext,
  GroundedGenerationInput,
  LifecycleIntent,
  ResponseGenerator,
  SessionActivityEvent,
  SessionActivityType,
} from "./types";

export { classifyLifecycleIntent } from "./classify-intent";
export { buildGroundedContext } from "./build-context";
export {
  MockResponseGenerator,
  mockResponseGenerator,
} from "./response-generator";
export {
  buildConversationSessionSummary,
  buildSessionActivity,
  createAssistantWelcome,
  createProductContextNotice,
  createSessionContext,
  getAssistantSuggestionCards,
  getAssistantSuggestions,
  getDynamicSuggestionCards,
  processLifecycleQuestion,
} from "./orchestrator";
export type {
  OrchestratedAssistantTurn,
  ProcessQuestionOptions,
} from "./orchestrator";
