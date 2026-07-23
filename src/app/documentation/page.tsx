import { ExternalLink, FileText } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PlaceholderCard } from "@/components/common/placeholder-card";
import { Button } from "@/components/ui/button";

const docCategories = [
  {
    title: "Migration guides",
    count: 12,
    description: "Step-by-step guides for upgrading Red Hat products",
  },
  {
    title: "Compatibility matrices",
    count: 8,
    description: "Hardware and software compatibility references",
  },
  {
    title: "EOL policies",
    count: 5,
    description: "Official lifecycle and support policy documentation",
  },
  {
    title: "Best practices",
    count: 15,
    description: "Recommended approaches for enterprise migrations",
  },
];

export default function DocumentationPage() {
  return (
    <>
      <PageHeader
        title="Documentation"
        description="Technical documentation, guides, and references for your lifecycle transition."
      >
        <Button variant="outline">
          <ExternalLink className="h-4 w-4" />
          Red Hat docs
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        {docCategories.map((category) => (
          <PlaceholderCard
            key={category.title}
            title={category.title}
            description={category.description}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                {category.count} documents
              </div>
              <Button variant="ghost" size="sm">
                Browse
              </Button>
            </div>
          </PlaceholderCard>
        ))}
      </div>
    </>
  );
}
