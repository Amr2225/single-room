import moment from "moment";

const mockAuditTrailData = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  action: "Created a new decision",
  createdAt: "2021-01-01 12:19:31",
};

// const LINE_HEIGHT = 50;

export default function AuditTrail() {
  return (
    <div className='flex items-start gap-2 relative animate-in slide-in-from-bottom-30 fade-in-20 duration-300 transition-all mt-2'>
      <div>
        <div className='flex flex-col items-center relative min-h-(--audit-trail-line-height)'>
          <div className='size-2 bg-neutral-500/80 rounded-full' />
          <div className='w-[1.5px] bg-neutral-500/80 absolute top-2 bottom-0 left-[50%] -translate-x-[30%]' />
        </div>
        <div className='flex flex-col items-center relative min-h-(--audit-trail-line-height)'>
          <div className='size-2 bg-neutral-950 rounded-full' />
          <div className='w-[1.5px] bg-neutral-500/80 absolute top-2 bottom-0 left-[50%] -translate-x-[30%]' />
        </div>
      </div>

      <div className='space-y-4'>
        <div>
          <p className='text-sm text-muted-foreground'>
            {moment(mockAuditTrailData.createdAt).format("DD/MM/YYYY hh:mm A")}
          </p>
          <span className='space-x-1'>
            <h4 className='font-medium capitalize inline'>{mockAuditTrailData.name}</h4>
            <p className='text-sm text-muted-foreground capitalize inline'>
              {mockAuditTrailData.action}
            </p>
          </span>
        </div>

        <div>
          <p className='text-sm text-muted-foreground'>
            {moment(mockAuditTrailData.createdAt).format("DD/MM/YYYY hh:mm A")}
          </p>
          <span className='space-x-1'>
            <h4 className='font-medium capitalize inline'>{mockAuditTrailData.name}</h4>
            <p className='text-sm text-muted-foreground capitalize inline'>
              {mockAuditTrailData.action}
            </p>
          </span>
        </div>
      </div>
    </div>
  );
}
