"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export function SettingsForms() {
  return (
    <div className="space-y-6">
      <Card className="copilot-enter overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Organization profile</CardTitle>
          <CardDescription>
            Placeholder settings for your customer account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="org-name">Organization name</Label>
              <Input id="org-name" defaultValue="Logesh Industries" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select id="industry" defaultValue="manufacturing">
                <option value="manufacturing">Manufacturing</option>
                <option value="finance">Financial Services</option>
                <option value="healthcare">Healthcare</option>
                <option value="public">Public Sector</option>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Account notes</Label>
            <Textarea
              id="notes"
              defaultValue="Primary focus: RHV Extended Life migration planning."
            />
          </div>
          <Button type="button">Save changes</Button>
        </CardContent>
      </Card>

      <Card className="copilot-enter overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Notification preferences</CardTitle>
          <CardDescription>
            Choose when Lifecycle Copilot should notify your team
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Alert email</Label>
              <Input
                id="email"
                type="email"
                defaultValue="lifecycle@logeshindustries.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="frequency">Digest frequency</Label>
              <Select id="frequency" defaultValue="weekly">
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </Select>
            </div>
          </div>
          <Separator />
          <div className="space-y-3 text-sm">
            {[
              "Notify when a product enters Extended Life",
              "Notify 90 days before support ends",
              "Notify on new AI recommendations",
            ].map((label) => (
              <label
                key={label}
                className="flex cursor-pointer items-center gap-3 rounded-lg border bg-muted/15 px-3 py-2.5 transition-colors hover:bg-muted/30"
              >
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 rounded border-input accent-[var(--primary)]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <Button type="button" variant="outline">
            Update preferences
          </Button>
        </CardContent>
      </Card>

      <Card className="copilot-enter overflow-hidden">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Display & defaults</CardTitle>
          <CardDescription>
            Configure default views for Dashboard and Explorer
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="default-risk">Default risk filter</Label>
              <Select id="default-risk" defaultValue="high">
                <option value="all">All risks</option>
                <option value="high">High and Critical</option>
                <option value="critical">Critical only</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select id="timezone" defaultValue="utc">
                <option value="utc">UTC</option>
                <option value="est">Eastern (US)</option>
                <option value="ist">India Standard Time</option>
              </Select>
            </div>
          </div>
          <Button type="button" variant="secondary">
            Apply defaults
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
