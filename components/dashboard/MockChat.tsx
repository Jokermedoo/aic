import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

export default function MockChat() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Chat Interface</CardTitle>
      </CardHeader>
      <CardContent>
        {/* This is a mock interface. Future integration will involve a real-time chat component here. */}
        <div className="space-y-4">
          <div className="flex items-start gap-2.5">
            <div className="flex flex-col gap-1 w-full max-w-[320px]">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="text-sm font-semibold text-foreground">AI Agent</span>
              </div>
              <div className="flex flex-col leading-1.5 p-4 border-gray-200 bg-secondary rounded-e-xl rounded-es-xl">
                <p className="text-sm font-normal text-secondary-foreground">Hello! How can I help you build a website today?</p>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5 justify-end">
            <div className="flex flex-col gap-1 w-full max-w-[320px]">
              <div className="flex items-center space-x-2 rtl:space-x-reverse justify-end">
                <span className="text-sm font-semibold text-foreground">You</span>
              </div>
              <div className="flex flex-col leading-1.5 p-4 border-gray-200 bg-primary rounded-s-xl rounded-ee-xl">
                <p className="text-sm font-normal text-primary-foreground">I need a portfolio site for a photographer.</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="relative w-full">
          <Input placeholder="Describe your website..." className="pr-12" />
          <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
