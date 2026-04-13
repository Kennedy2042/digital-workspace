import DigitalItemForms from "@/components/DigitalItemForms";
import DigitalItemList from "@/components/DigitalItemList";
import Image from "next/image";

export default function Home() {
  return (
    <div className="p-4">
      <main className="flex flex-col gap-5">
        <DigitalItemForms/>
        <DigitalItemList/>
      </main>
    </div>
  );
}
