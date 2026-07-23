import { Mail, Phone } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PlaceholderCard } from "@/components/common/placeholder-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const contacts = [
  {
    name: "Sarah Chen",
    role: "Technical Account Manager",
    email: "sarah.chen@redhat.com",
    initials: "SC",
  },
  {
    name: "Michael Torres",
    role: "Solutions Architect",
    email: "michael.torres@redhat.com",
    initials: "MT",
  },
  {
    name: "Support Team",
    role: "24/7 Enterprise Support",
    email: "support@redhat.com",
    initials: "ST",
  },
];

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        title="Contacts"
        description="Your Red Hat support and account team for lifecycle assistance."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => (
          <PlaceholderCard
            key={contact.email}
            title={contact.name}
            description={contact.role}
          >
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  {contact.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <p className="text-sm text-muted-foreground">{contact.email}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </Button>
                </div>
              </div>
            </div>
          </PlaceholderCard>
        ))}
      </div>
    </>
  );
}
