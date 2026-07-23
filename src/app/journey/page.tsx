import { PageHeader } from "@/components/common/page-header";
import { PlaceholderCard } from "@/components/common/placeholder-card";
import { Button } from "@/components/ui/button";

const journeySteps = [
  {
    step: 1,
    title: "Assess current environment",
    status: "Completed",
  },
  {
    step: 2,
    title: "Identify migration targets",
    status: "In progress",
  },
  {
    step: 3,
    title: "Plan migration timeline",
    status: "Not started",
  },
  {
    step: 4,
    title: "Execute and validate",
    status: "Not started",
  },
];

export default function JourneyPage() {
  return (
    <>
      <PageHeader
        title="Journey"
        description="Follow a guided step-by-step path through your product lifecycle transition."
      >
        <Button variant="outline">Resume journey</Button>
      </PageHeader>

      <div className="space-y-4">
        {journeySteps.map((item) => (
          <PlaceholderCard
            key={item.step}
            title={`Step ${item.step}: ${item.title}`}
            description={`Status: ${item.status}`}
          >
            <div className="h-2 w-full rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-primary"
                style={{
                  width:
                    item.status === "Completed"
                      ? "100%"
                      : item.status === "In progress"
                        ? "50%"
                        : "0%",
                }}
              />
            </div>
          </PlaceholderCard>
        ))}
      </div>
    </>
  );
}
