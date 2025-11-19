import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const page = () => {
  const something = true;
  return (
    <div
      className={cn("text-red-500", something === true ? "text-green-500" : "")}
    >
      page
      <Button variant="outline">Coding!</Button>
    </div>
  );
};

export default page;
