import { PageHeader } from "@/components/common/page-header";
import { PlaceholderCard } from "@/components/common/placeholder-card";
import { Button } from "@/components/ui/button";

export default function FeedbackPage() {
  return (
    <>
      <PageHeader
        title="Feedback"
        description="Share your experience and help us improve the Lifecycle Navigator."
      />

      <PlaceholderCard
        title="Send feedback"
        description="Tell us what's working well and what we can improve."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Overall experience</label>
            <div className="h-10 rounded-md border bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
              Select a rating...
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Comments</label>
            <div className="min-h-[120px] rounded-md border bg-muted/30 px-3 py-2 text-sm text-muted-foreground">
              Share your thoughts about the portal experience...
            </div>
          </div>
          <Button disabled>Submit feedback</Button>
        </div>
      </PlaceholderCard>
    </>
  );
}
