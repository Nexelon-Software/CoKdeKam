import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { Button } from "@cokdekam/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@cokdekam/ui/card";

export function ForbiddenContent() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-destructive" />
          Prístup zamietnutý
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Tento admin portál je dostupný iba pre používateľov s rolou{" "}
          <span className="font-medium text-foreground">admin</span>.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild>
            <Link href="/">Späť na hlavnú stránku</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/login">Prihlásiť sa iným účtom</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
