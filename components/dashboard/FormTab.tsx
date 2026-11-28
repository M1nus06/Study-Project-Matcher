import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TabPost from "./tab/TabPost";
import TabRequest from "./tab/TabRequest";

export default function FormTab() {
  return (
    <div className="w-full flex justify-center px-4">
      <Tabs defaultValue="account" className="w-full max-w-6xl">
        <TabsList className="grid w-full max-w-xl mx-auto grid-cols-2">
          <TabsTrigger value="account">Your post</TabsTrigger>
          <TabsTrigger value="password">Your request</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="mt-4">
          <TabPost />
        </TabsContent>

        <TabsContent value="password" className="mt-4">
          <TabRequest />
        </TabsContent>
      </Tabs>
    </div>
  );
}