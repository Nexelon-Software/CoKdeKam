"use client";

import { useState } from "react";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { MoreVertical, Search, Shield, Trash2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@cokdekam/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@cokdekam/ui/alert-dialog";
import { Badge } from "@cokdekam/ui/badge";
import { Button } from "@cokdekam/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@cokdekam/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@cokdekam/ui/dropdown-menu";
import { Input } from "@cokdekam/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@cokdekam/ui/table";
import { toast } from "@cokdekam/ui/toast";

import { useTRPC } from "~/trpc/react";

export default function UsersPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { data } = useSuspenseQuery(trpc.user.getAllUsers.queryOptions());
  const { data: session } = useSuspenseQuery(
    trpc.auth.getSession.queryOptions(),
  );
  type AdminUser = (typeof data)[number];

  const [searchQuery, setSearchQuery] = useState("");
  const [userPendingDelete, setUserPendingDelete] = useState<AdminUser | null>(
    null,
  );

  const setRole = useMutation(
    trpc.user.setUserRole.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.user.pathFilter());
        toast.success("Rola bola aktualizovaná");
      },
      onError: (err) => toast.error(err.message),
    }),
  );

  const deleteUser = useMutation(
    trpc.user.adminDeleteUser.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.user.pathFilter());
        setUserPendingDelete(null);
        toast.success("Používateľ bol zmazaný");
      },
      onError: (err) => toast.error(err.message),
    }),
  );

  const filtered = data.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Používatelia</CardTitle>
          <CardDescription>
            Správa účtov pre Čo? Kde? Kam? ({data.length} celkom)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Hľadať podľa mena alebo e-mailu..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Používateľ</TableHead>
                <TableHead>Rola</TableHead>
                <TableHead>Registrácia</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.image ?? undefined} />
                        <AvatarFallback>
                          {user.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                      {user.role === "admin" ? "Admin" : "Používateľ"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString("sk-SK")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            setRole.mutate({
                              userId: user.id,
                              role: user.role === "admin" ? "user" : "admin",
                            })
                          }
                          disabled={user.id === session?.user.id}
                        >
                          <Shield className="mr-2 h-4 w-4" />
                          {user.role === "admin"
                            ? "Odobrať admin"
                            : "Udeliť admin"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setUserPendingDelete(user)}
                          disabled={user.id === session?.user.id}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Zmazať
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog
        open={!!userPendingDelete}
        onOpenChange={(open) => !open && setUserPendingDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Zmazať používateľa?</AlertDialogTitle>
            <AlertDialogDescription>
              Táto akcia je nevratná. Účet {userPendingDelete?.email} bude
              natrvalo odstránený.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Zrušiť</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                userPendingDelete &&
                deleteUser.mutate({ userId: userPendingDelete.id })
              }
            >
              Zmazať
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

