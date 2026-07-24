"use client";

import { useState } from "react";

import { LifecycleAssistantChat } from "@/components/chat/LifecycleAssistantChat";
import { ProductKnowledgeSections } from "@/components/chat/ProductKnowledgeSections";
import { ChatSkeleton } from "@/components/common/LoadingSkeletons";
import { PageHeader } from "@/components/common/PageHeader";
import type { ConversationDocTopic } from "@/components/documentation/SmartDocumentationAssistant";
import { LifecycleAssessmentCard } from "@/components/decision/LifecycleAssessmentCard";
import { BusinessImpactDecisionAdvisor } from "@/components/decision/BusinessImpactDecisionAdvisor";
import { EscalationContactAdvisor } from "@/components/escalation/EscalationContactAdvisor";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDemoLoading } from "@/hooks/use-demo-loading";
import { assessProduct, knowledgeService } from "@/knowledge";

export function LifecycleCopilot() {
  const loading = useDemoLoading(450);
  const products = knowledgeService.getCatalog();
  const defaultProductId =
    knowledgeService.getCopilotProducts()[0]?.id ?? products[0]?.id ?? "rhv";
  const [productId, setProductId] = useState(defaultProductId);
  const [conversationTopic, setConversationTopic] =
    useState<ConversationDocTopic | null>(null);

  const knowledge = knowledgeService.getProductKnowledge(productId);
  const selectedProduct = products.find((product) => product.id === productId);
  const assessment = assessProduct(productId);

  function handleProductChange(nextProductId: string) {
    setProductId(nextProductId);
    setConversationTopic(null);
  }

  return (
    <>
      <PageHeader
        eyebrow="AI Assistant"
        title="Lifecycle Copilot"
        description="Enterprise AI assistant grounded in product knowledge and Decision Engine assessments"
      />

      {loading ? (
        <ChatSkeleton />
      ) : knowledge && assessment ? (
        <div className="space-y-8">
          <LifecycleAssistantChat
            productId={productId}
            products={products}
            onProductChange={handleProductChange}
            productName={knowledge.productOverview.name}
            productStatus={selectedProduct?.status}
            onTopicChange={setConversationTopic}
          />

          <LifecycleAssessmentCard assessment={assessment} />

          <BusinessImpactDecisionAdvisor
            key={`decision-${productId}`}
            productId={productId}
            knowledge={knowledge}
            assessment={assessment}
          />

          <EscalationContactAdvisor
            key={`escalation-${productId}-${conversationTopic?.question ?? "default"}`}
            productId={productId}
            knowledge={knowledge}
            assessment={assessment}
            conversationTopic={conversationTopic}
          />

          <ProductKnowledgeSections
            productId={productId}
            knowledge={knowledge}
            conversationTopic={conversationTopic}
          />
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No knowledge available</CardTitle>
            <CardDescription>
              Select a supported product to view Lifecycle Copilot guidance.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </>
  );
}
