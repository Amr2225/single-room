import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function Comments() {
  return (
    <div className='animate-in slide-in-from-bottom-30 fade-in-20 duration-300 transition-all mt-2'>
      <Card className='gap-2'>
        <CardHeader>
          <CardTitle>Reviewer Comments</CardTitle>
        </CardHeader>

        <CardContent className='pt-0 mt-0'>
          <div className='flex items-start gap-2'>
            <p className='size-10 bg-primary text-white rounded-full grid place-items-center font-semibold'>
              A
            </p>

            <div className='bg-white p-3 rounded-md w-full space-y-2'>
              <div className='flex items-center justify-between'>
                <span className='flex items-center gap-2'>
                  <h3 className='font-medium'>Amr Mohamed</h3>
                  <p className='text-sm text-red-700'>Not Resolved</p>
                </span>

                <Button variant='ghost' size='icon' className='cursor-pointer'>
                  <Check className='size-4 text-green-800' />
                </Button>
              </div>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <AddComment />
    </div>
  );
}

const AddComment = () => {
  return (
    <div className='mt-5'>
      <h3 className='font-medium'>Add Comment</h3>

      <Textarea
        placeholder='Add a comment'
        className='mt-2 bg-white rounded-md p-2 resize-none min-h-24'
        rows={5}
      />
      <div className='w-full flex justify-end mt-4'>
        <Button>Add Comment</Button>
      </div>
    </div>
  );
};
