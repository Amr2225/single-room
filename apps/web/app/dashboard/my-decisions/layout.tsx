import MyDecisionsGuard from "@/guard/guard";

export default async function MyDecisionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <MyDecisionsGuard path='/dashboard/my-decisions'>
      <div className='space-y-4'>{children}</div>
    </MyDecisionsGuard>
  );
}
