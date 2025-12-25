import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AuditTrail from "./audit-trail";
import Comments from "./comments";

export default function InlineTabs() {
  return (
    <Tabs defaultValue='comments' className='mt-5'>
      <div className='border-b border-gray200'>
        <TabsList>
          <TabsTrigger value='comments'>Comments</TabsTrigger>
          <TabsTrigger value='audit-trail'>Audit Trail</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value='comments'>
        <Comments />
      </TabsContent>
      <TabsContent value='audit-trail'>
        <AuditTrail />
      </TabsContent>
    </Tabs>
  );
}
