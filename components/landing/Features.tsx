import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Zap, Code, Settings } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Fast",
    description: "Generate a complete website in minutes, not weeks. Our AI handles everything from design to deployment-ready code.",
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: "No Code Required",
    description: "Simply describe what you want. Our platform translates your conversation into clean, professional code.",
  },
  {
    icon: <Settings className="h-8 w-8 text-primary" />,
    title: "Fully Customizable",
    description: "Get the full source code. Tweak, customize, and extend your website without any limitations.",
  },
];

export default function Features() {
  return (
    <section className="container py-12 md:py-20">
      <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index}>
            <CardHeader>
              {feature.icon}
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
