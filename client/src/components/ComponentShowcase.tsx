import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "./CodeBlock";

interface ComponentShowcaseProps {
  title: string;
  description: string;
  preview: React.ReactNode;
  code: string;
  usage?: string;
}

export function ComponentShowcase({ 
  title, 
  description, 
  preview, 
  code, 
  usage 
}: ComponentShowcaseProps) {
  return (
    <Card className="overflow-hidden" id={title.toLowerCase().replace(/\s+/g, '-')}>
      <div className="border-b bg-card p-6">
        <h3 className="mb-2 font-serif text-2xl font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <Tabs defaultValue="preview" className="w-full">
        <div className="border-b px-6">
          <TabsList className="h-12 bg-transparent">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            {usage && <TabsTrigger value="usage">Usage</TabsTrigger>}
          </TabsList>
        </div>

        <TabsContent value="preview" className="p-6">
          <div className="flex items-center justify-center min-h-[200px]">
            {preview}
          </div>
        </TabsContent>

        <TabsContent value="code" className="p-6">
          <CodeBlock code={code} />
        </TabsContent>

        {usage && (
          <TabsContent value="usage" className="p-6">
            <CodeBlock code={usage} />
          </TabsContent>
        )}
      </Tabs>
    </Card>
  );
}
