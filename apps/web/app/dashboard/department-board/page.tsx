import { Button } from "@/components/ui/button";

export default function DepartmentBoardPage() {
  return (
    <div className='text-2xl text-foreground'>
      <h1>Department Board</h1>
      <Button>Click me</Button>

      <div className='flex gap-4'>
        <div className='size-10 bg-accent' />
        <div className='size-10 bg-primary' />
        <div className='size-10 bg-secondary' />
        <div className='size-10 bg-green-800' />
        <div className='size-10 bg-muted' />
        <div className='size-10 bg-card' />
      </div>
    </div>
  );
}
