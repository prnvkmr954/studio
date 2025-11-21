import { SectionWrapper } from "@/components/layout/section-wrapper";
import { tabsData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Users } from "lucide-react";

export function Community() {
  return (
    <SectionWrapper id="community" title="Community Involvement" icon={Users} className="bg-secondary">
      <Tabs defaultValue="talks" className="w-full">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mx-auto max-w-md">
          {tabsData.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="gap-2">
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabsData.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tab.data.map((item: any, index: number) => {
                const image = getPlaceholderImage(item.image);
                return (
                  <Card key={index} className="flex flex-col">
                    {image && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover rounded-t-lg"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                      {tab.value === 'talks' && <CardDescription>{item.event}</CardDescription>}
                      {tab.value === 'hackathons' && <CardDescription>Role: {item.role}</CardDescription>}
                      {tab.value === 'workshops' && <CardDescription>Audience: {item.audience}</CardDescription>}
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground">{item.description || item.summary}</p>
                    </CardContent>
                    <CardFooter className="flex justify-start gap-2">
                      {item.links?.map((link: any, linkIndex: number) => (
                        <Button key={linkIndex} asChild variant="outline" size="sm">
                          <Link href={link.url} target="_blank">
                            <link.icon className="mr-2 h-4 w-4" />
                            {link.type.charAt(0).toUpperCase() + link.type.slice(1)}
                          </Link>
                        </Button>
                      ))}
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </SectionWrapper>
  );
}
