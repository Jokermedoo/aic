import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar } from '@/components/ui/avatar';
import { ChatMessage } from '@/types';
import { Send, Bot, User, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isLoading = false
}) => {
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const renderMessage = (message: ChatMessage, index: number) => (
    <motion.div
      key={message.id || index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 * index }}
      className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
    >
      {message.sender === 'assistant' && (
        <Avatar className="h-8 w-8 bg-primary flex items-center justify-center">
          <Bot className="h-4 w-4 text-primary-foreground" />
        </Avatar>
      )}
      
      <div className={`max-w-[80%] space-y-2 ${message.sender === 'user' ? 'order-first' : ''}`}>
        <Card className={`p-3 text-sm leading-relaxed whitespace-pre-wrap ${
          message.sender === 'user' 
            ? 'bg-primary text-primary-foreground ml-auto' 
            : message.type === 'error' ? 'bg-destructive/20 border-destructive' : 'bg-muted'
        }`}>
          {message.type === 'error' && <AlertTriangle className="inline-block h-4 w-4 mr-2 text-destructive" />}
          {message.content}
        </Card>
      </div>
      
      {message.sender === 'user' && (
        <Avatar className="h-8 w-8 bg-secondary flex items-center justify-center">
          <User className="h-4 w-4" />
        </Avatar>
      )}
    </motion.div>
  );

  return (
    <Card className="h-full flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 bg-primary flex items-center justify-center">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </Avatar>
          <div>
            <h3 className="font-semibold">مساعد Chat2Site</h3>
            <p className="text-sm text-muted-foreground">جاهز لمساعدتك في إنشاء موقعك</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 && !isLoading ? (
            <div className="text-center py-8 space-y-3 text-muted-foreground">
              <Bot className="h-12 w-12 mx-auto" />
              <p className="text-lg font-medium">ابدأ مشروعك الآن</p>
              <p className="text-sm">
                اكتب وصفاً لموقعك المراد إنشاؤه. مثال: "أنشئ لي صفحة هبوط لمتجر إلكتروني يبيع القهوة"
              </p>
            </div>
          ) : (
            messages.map((msg, i) => renderMessage(msg, i))
          )}
          
          {isLoading && messages.length > 0 && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 bg-primary flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </Avatar>
              <Card className="p-3 bg-muted">
                <div className="flex space-x-1 rtl:space-x-reverse items-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </Card>
            </div>
          )}
          
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="relative">
          <Textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="اكتب رسالتك هنا..."
            disabled={isLoading}
            className="flex-1 pr-4 pl-12"
            rows={1}
          />
          <Button 
            type="submit" 
            onClick={handleSubmit}
            disabled={!inputValue.trim() || isLoading}
            size="icon"
            className="absolute bottom-2 left-2"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ChatInterface;
