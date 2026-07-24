"use client";

import { useState } from "react";

import { ChatInterface } from "@/components/chat/ChatInterface";
import { ProductKnowledgeSections } from "@/components/chat/ProductKnowledgeSections";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  availableProducts,
  getProductKnowledge,
} from "@/knowledge";

export function LifecycleCopilot() {
  const [productId, setProductId] = useState(availableProducts[0]?.id ?? "rhv");
  const knowledge = getProductKnowledge(productId);
  const selectedProduct = availableProducts.find(
    (product) => product.id === productId
  );

  return (
    <>
      <PageHeader
        title="Lifecycle Copilot"
        description="Guided End-of-Life insights from the product knowledge layer, with sample chat prompts"
      >
        <div className="w-full space-y-2 sm:w-[280px]">
          <Label htmlFor="product-selector">Product</Label>
          <Select
            id="product-selector"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            aria-label="Select product"
          >
            {availableProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.label}
              </option>
            ))}
          </Select>
        </div>
      </PageHeader>

      {knowledge ? (
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {knowledge.productOverview.name}
              </CardTitle>
              <CardDescription>
                {selectedProduct?.description ??
                  knowledge.productOverview.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {knowledge.productOverview.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {knowledge.productOverview.versionsInScope.map((version) => (
                  <span
                    key={version}
                    className="rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-medium"
                  >
                    {version}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <ProductKnowledgeSections knowledge={knowledge} />

          <ChatInterface
            suggestions={knowledge.aiContextNotes.samplePrompts}
          />
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">No knowledge available</CardTitle>
            <CardDescription>
              Select a supported product to view Lifecycle Copilot guidance.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </>
  );
}
