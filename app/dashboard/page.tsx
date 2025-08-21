import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import MockChat from "@/components/dashboard/MockChat";
import { PlusCircle } from "lucide-react";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

async function getProjects(userId: string) {
  const projects = await prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
  return projects;
}

export default async function Dashboard() {
  const session = await auth();
  // We can safely assume session and user exist due to the layout protection
  const projects = await getProjects(session!.user!.id!);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Projects</h1>
        <Button className="gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Start New Site
          </span>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
         <Card className="border-dashed">
            <CardHeader className="flex h-full items-center justify-center text-center">
              <div>
                <PlusCircle className="mx-auto h-8 w-8 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-medium">New Project</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start a new conversation to build your next site.
                </p>
              </div>
            </CardHeader>
          </Card>
      </div>
      <MockChat />
    </>
  );
}
