import { Button } from "@/components/ui/button";
import Image from "next/image";
export default function Home() {
  return (
    <div className="flex h-screen max-h-screen">
     <section className="-webkit-scrollbar{ width: 0px; height: 0px; border-radius: 0px} relative flex-1 overflow-y-auto px-[5%] my-auto" >
      <div className="max-w-[496px] mx-auto flex size-full flex-col py-10"  >
        <Image src="/assets/icons/logo-full.svg" alt="patient" width={1000} height={1000} className="mb-12 h-10 w-fit" />
      </div>
     </section>
    </div>
  );
}
