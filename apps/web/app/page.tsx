import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowRightIcon, CheckCircle, ClipboardList, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import SessionStatus from "@/components/session-status";

const ICON_STYLES = "size-5 text-primary group-hover:text-primary-foreground";
const CARD_STYLES =
  "space-y-1 w-1/3 shadow-sm p-2 rounded-md border min-h-30 group hover:bg-primary hover:text-primary-foreground hover:translate-y-[-5px] transition-all duration-200";
const cards = [
  {
    icon: <CheckCircle className={ICON_STYLES} />,
    title: "Clear approvals",
    description: "Define precise workflows for every decision type.",
  },
  {
    icon: <ClipboardList className={ICON_STYLES} />,
    title: "Traceable decisions",
    description: "Full audit trails for compliance and history.",
  },
  {
    icon: <Eye className={ICON_STYLES} />,
    title: "Transparency",
    description: "Department-level visibility for seamless collaboration.",
  },
];

export default async function Home() {
  const headersList = await headers();
  const sessionStatus = headersList.get("X-Session-Status") as "authenticated" | "expired" | null;

  return (
    <main className='min-h-screen w-full flex flex-col'>
      <header className='bg-muted w-full py-4'>
        <div className='flex items-center justify-between max-w-[1500px] mx-auto '>
          <span className='flex items-center gap-2'>
            <Image src='/logo.png' alt='Single Room' width={54} height={54} />
            <h3 className='text-2xl font-bold'>Single Room</h3>
          </span>

          {sessionStatus === "authenticated" ? (
            <Button variant={"link"} asChild>
              <Link href='/dashboard'>Go to Dashboard</Link>
            </Button>
          ) : (
            <Button variant={"outline"} asChild>
              <Link href='/login'>Login</Link>
            </Button>
          )}
        </div>
      </header>

      <div className='max-w-[1500px] mx-auto'>
        <div className='grid place-content-center text-center h-[calc(100vh-500px)]'>
          <div className='space-y-4'>
            <h1 className='text-6xl font-bold'>
              Decisions With <br /> Total Traceability
            </h1>

            <p className='text-xl text-muted-foreground'>
              Clear approvals, traceable decisions, and department-level <br /> transparency for
              modern enterprises.
            </p>

            <Button size='lg' className='mt-5' asChild>
              <Link href='/login'>
                Get Started
                <ArrowRightIcon className='size-4' />
              </Link>
            </Button>
          </div>
        </div>

        <Separator orientation='horizontal' className='h-px w-full' />
        <div className='flex items-start justify-between mt-5 gap-10'>
          {cards.map((card) => (
            <div className={CARD_STYLES}>
              {card.icon}
              <h3 className='text-xl font-bold'>{card.title}</h3>
              <p className='text-sm text-muted-foreground group-hover:text-primary-foreground transition-all'>
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <SessionStatus sessionStatus={sessionStatus} />
    </main>
  );
}
