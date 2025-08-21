import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$9",
    features: ["5 Projects", "Basic AI Model", "Community Support"],
  },
  {
    name: "Pro",
    price: "$29",
    features: ["Unlimited Projects", "Advanced AI Model", "Email Support", "Custom Domains"],
    popular: true,
  },
  {
    name: "Agency",
    price: "$99",
    features: ["All Pro Features", "Team Collaboration", "Priority Support", "API Access"],
  },
];

export default function Pricing() {
  return (
    <section className="container py-12 md:py-20">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
          Simple, Transparent Pricing
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Choose the plan that's right for you. No hidden fees.
        </p>
      </div>
      <div className="mx-auto grid w-full items-start gap-10 p-10 md:grid-cols-3">
        {tiers.map((tier) => (
          <Card key={tier.name} className={tier.popular ? "border-primary" : ""}>
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>
                <span className="text-4xl font-bold">{tier.price}</span>
                /mo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Get Started</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
