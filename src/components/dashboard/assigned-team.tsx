import { Mail } from "lucide-react";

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
import type { Customer } from "@/types/customer";

interface AssignedTeamProps {
  customer: Customer;
}

export function AssignedTeam({ customer }: AssignedTeamProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Assigned Red Hat Team</CardTitle>
        <CardDescription>
          Your dedicated contacts for lifecycle and migration support
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {customer.team.map((member) => (
          <div
            key={member.email}
            className="flex items-center gap-4 rounded-lg border p-4"
          >
            <Avatar className="h-10 w-10">
              <AvatarFallback
                className={
                  member.primary
                    ? "bg-primary text-primary-foreground text-xs"
                    : "bg-primary/10 text-primary text-xs"
                }
              >
                {member.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold">{member.name}</p>
                {member.primary && (
                  <Badge variant="secondary" className="text-[10px]">
                    Primary contact
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{member.role}</p>
              <p className="text-xs text-muted-foreground">{member.email}</p>
            </div>
            <Button variant="outline" size="sm" disabled>
              <Mail className="h-3.5 w-3.5" />
              Contact
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
